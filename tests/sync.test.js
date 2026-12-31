import 'fake-indexeddb/auto'
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash, scryptSync } from 'node:crypto'
import * as store from '../src/lib/store.js'
import { clear, login, sync } from '../src/lib/cloud.js'
import { syncFiles } from '../src/lib/core.js'
import { handle } from '../api/_sync.js'

const password = 'test-pass'
const derived = scryptSync(password, 'salt', 32, { N: 2 ** 17, maxmem: 2 ** 28 })
const account = { email: 'me@example.com', salt: 'salt', hash: createHash('sha256').update(derived).digest('hex') }

function server() {
    const files = new Map()
    const uploads = []
    const storage = {
        put: async (path, body) => void files.set(path, body),
        get: async (path) => files.get(path) ?? null,
        list: async (prefix) => [...files.keys()].filter((p) => p.startsWith(prefix)),
        del: async (paths) => paths.forEach((p) => files.delete(p)),
    }
    globalThis.fetch = (url, options) => {
        if (options.method === 'PUT') uploads.push(url)
        return handle(new Request(new URL(url, 'http://localhost'), options), storage, account, { wait: 0 })
    }
    const names = () => [...files.keys()].filter((p) => p.startsWith('meta/')).map((p) => String(JSON.parse(Buffer.from(p.split('/')[1], 'base64url')))).sort()
    return { files, uploads, names }
}
const wipe = async () => {
    const db = await new Promise((ok) => (indexedDB.open('englishgym').onsuccess = (e) => ok(e.target.result)))
    const tx = db.transaction([...db.objectStoreNames], 'readwrite')
    for (const name of db.objectStoreNames) tx.objectStore(name).clear()
    await new Promise((ok) => (tx.oncomplete = ok))
    db.close()
}

test('sign in: a wrong password or unknown token is refused', async () => {
    server()
    await assert.rejects(login(account.email, 'wrong'), { status: 401 })
    await assert.rejects(sync(account.hash), { status: 401 })
    assert.equal(await login(' ME@example.com ', password), derived.toString('hex'))
})

test('sync: a new device gets records and audio, unchanged files are not resent', async () => {
    const remote = server()
    const token = await login(account.email, password)
    const voice = 'v'.repeat(4 * 1024 * 1024)
    await store.save({ takes: [{ id: 'a', topicId: 1, kind: 1, createdAt: 1 }] })
    await store.saveAudio('a', { blob: new Blob([voice], { type: 'audio/webm' }), seconds: 7 })
    assert.equal((await sync(token)).received, 0)
    assert.deepEqual(remote.names(), ['file-a', 'store-takes.json'])

    await wipe()
    remote.uploads.length = 0
    assert.equal((await sync(token)).received, 1)
    assert.equal((await store.readAll()).takes[0].id, 'a')
    const audio = await store.getAudio('a')
    assert.deepEqual([audio.seconds, audio.blob.type, (await audio.blob.text()) === voice], [7, 'audio/webm', true])
    assert.deepEqual(remote.uploads, [])

    await store.save({ takes: [{ id: 'a', topicId: 1, kind: 1, createdAt: 1, discarded: true }] })
    await sync(token)
    assert.deepEqual(remote.names(), ['store-takes.json'])
    assert.equal([...remote.files.keys()].filter((p) => p.startsWith('part/')).length, 1)
})

test('clear all: other devices clear too, later work stays', async () => {
    const remote = server()
    const token = await login(account.email, password)
    await wipe()
    await store.save({ takes: [{ id: 'old', topicId: 1, createdAt: 1 }] })
    await store.saveAudio('old', { blob: new Blob(['x']), seconds: 1 })
    await sync(token)

    const at = Date.now()
    await clear(token, at)
    assert.deepEqual(remote.names(), ['reset'])
    await new Promise((done) => setTimeout(done, 5))
    await store.save({ takes: [{ id: 'new', topicId: 2, createdAt: 2 }] })
    assert.equal((await sync(token)).reset, at)
    assert.deepEqual((await store.readAll()).takes.map((t) => t.id), ['new'])
    assert.equal(await store.getAudio('old'), undefined)

    await store.clearAll()
    assert.deepEqual((await store.readAll()).takes, [])
})

test('sync: keeps only the first and last recording of a topic', () => {
    const takes = [1, 2, 3].map((n) => ({ id: n, topicId: 1, createdAt: n }))
    const tasks = [{ id: 's', kind: 'speaking', numbers: [1, 2] }]
    assert.deepEqual([...syncFiles({ takes, tests: [{ id: 'x', pdfSize: 5 }], tasks })], [['1', null], ['3', null], ['x:pdf', 5], ['task-s:1', null], ['task-s:2', null]])
})
