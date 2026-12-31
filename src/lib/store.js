import { STORES, mergeBackup } from './core.js'

const request = (r) => new Promise((ok, fail) => ((r.onsuccess = () => ok(r.result)), (r.onerror = () => fail(r.error))))
const missingStores = (d) => [...STORES, 'audio'].filter((k) => !d.objectStoreNames.contains(k))
const connect = (version) =>
    new Promise((ok, fail) => {
        const r = indexedDB.open('englishgym', version)
        // only add missing stores
        r.onupgradeneeded = () =>
            missingStores(r.result).forEach((k) => r.result.createObjectStore(k, k === 'audio' ? undefined : { keyPath: 'id' }))
        r.onblocked = () => fail(new Error('App đang mở ở tab khác. Đóng các tab đó rồi tải lại trang.'))
        r.onsuccess = () => {
            r.result.onversionchange = () => r.result.close()
            ok(r.result)
        }
        r.onerror = () => fail(r.error)
    })
// no fixed version: the old Nuxt app used this name at version 10
const openLatest = async () => {
    const d = await connect()
    if (!missingStores(d).length) return d
    d.close()
    return connect(d.version + 1)
}
let db
const open = () => (db ??= openLatest())

async function write(byStore) {
    const names = Object.keys(byStore).filter((k) => byStore[k].length)
    if (!names.length) return
    const tx = (await open()).transaction(names, 'readwrite')
    for (const k of names) for (const m of byStore[k]) tx.objectStore(k).put(m)
    await new Promise((ok, fail) => ((tx.oncomplete = ok), (tx.onerror = tx.onabort = () => fail(tx.error))))
}
export const save = (byStore) => {
    const updatedAt = Date.now()
    for (const items of Object.values(byStore)) items.forEach((m) => (m.updatedAt = updatedAt))
    return write(byStore)
}
export async function readAll() {
    const d = await open()
    const items = await Promise.all(STORES.map((k) => request(d.transaction(k).objectStore(k).getAll())))
    return Object.fromEntries(STORES.map((k, i) => [k, items[i]]))
}

const audio = async (mode, action) => request(action((await open()).transaction('audio', mode).objectStore('audio')))
export const saveAudio = (id, o) => audio('readwrite', (s) => s.put(o, id))
export const getAudio = (id) => audio('readonly', (s) => s.get(id))
export const deleteAudio = (id) => audio('readwrite', (s) => s.delete(id))

const ids = (d, name) => request(d.transaction(name).objectStore(name).getAllKeys())
export async function clearAll() {
    const d = await open()
    for (const name of [...STORES, 'audio']) await request(d.transaction(name, 'readwrite').objectStore(name).clear())
}
export async function clearUpTo(time) {
    const d = await open()
    const all = await readAll()
    const gone = Object.fromEntries(STORES.map((k) => [k, all[k].filter((m) => m.updatedAt <= time)]))
    const owners = new Set([...gone.takes, ...gone.tests].map((m) => String(m.id)).concat(gone.tasks.map((t) => 'task-' + t.id), 'draft'))
    for (const key of await ids(d, 'audio')) if (owners.has(String(key).split(':')[0])) await deleteAudio(key)
    for (const k of STORES) for (const m of gone[k]) await request(d.transaction(k, 'readwrite').objectStore(k).delete(m.id))
}
export async function createBackup() {
    const text = JSON.stringify({ app: 'englishgym', createdAt: new Date().toISOString(), ...(await readAll()) })
    return new File([text], `rep-english-${new Date().toLocaleDateString('sv')}.txt`, { type: 'text/plain' })
}
export async function openBackup(file) {
    const incoming = mergeBackup(await readAll(), await file.text())
    await write(incoming)
    return STORES.reduce((s, k) => s + incoming[k].length, 0)
}

export function download(file) {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(file)
    a.download = file.name
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 60000)
}
/* call inside the tap */
export async function share(file) {
    if (navigator.canShare?.({ files: [file] })) {
        try {
            await navigator.share({ files: [file] })
            return 'shared'
        } catch (e) {
            if (e.name === 'AbortError') return 'cancelled'
        }
    }
    download(file)
    return 'downloaded'
}
