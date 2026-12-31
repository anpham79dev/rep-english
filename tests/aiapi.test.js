import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash, scryptSync } from 'node:crypto'
import { handle } from '../api/_ai.js'
import { parseVerdict } from '../src/lib/practice.js'

const key = scryptSync('test-pass', 'salt', 32, { N: 2 ** 17, maxmem: 2 ** 28 })
const account = { email: 'me@example.com', salt: 'salt', hash: createHash('sha256').update(key).digest('hex') }
const ask = (token, env, send) =>
    handle(new Request('http://localhost/api/ai', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ prompt: 'hi', audio: [{ mimeType: 'audio/webm', data: 'AA==' }] }) }), account, env, send)

test('only the signed-in user reaches Gemini, and the key stays on the server', async () => {
    assert.equal((await ask('00', { GEMINI_API_KEY: 'k' })).status, 401)
    assert.equal((await ask(key.toString('hex'), {})).status, 503)
    let sent
    const r = await ask(key.toString('hex'), { GEMINI_API_KEY: 'k', GEMINI_MODEL: 'm' }, async (url, options) => {
        sent = { url, options }
        return Response.json({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] })
    })
    assert.deepEqual(await r.json(), { text: 'ok' })
    assert.match(sent.url, /models\/m:generateContent$/)
    assert.equal(sent.options.headers['x-goog-api-key'], 'k')
    assert.equal(JSON.parse(sent.options.body).contents[0].parts.length, 2)
})

test('a verdict is read, anything else is no verdict', () => {
    assert.deepEqual(parseVerdict('SAI\n**I went home.**\nquá khứ'), { ok: false, right: 'I went home.', why: 'quá khứ' })
    assert.equal(parseVerdict('ĐÚNG\nI went home.').ok, true)
    assert.equal(parseVerdict('Sure! Here is'), null)
})
