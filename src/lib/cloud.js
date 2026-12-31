import * as store from './store.js'
import { STORES, stampOf, syncFiles } from './core.js'

const API = '/api/sync'
const PART = 3 * 1024 * 1024

async function call(token, query = '', options = {}) {
    const response = await fetch(API + query, { ...options, headers: { ...(token && { Authorization: `Bearer ${token}` }) } })
    if (!response.ok) {
        const message = response.status < 500 || response.status === 503 ? await response.text() : ''
        throw Object.assign(new Error(message || `Máy chủ đồng bộ báo lỗi ${response.status}.`), { status: response.status })
    }
    return response
}
const base64 = (blob) => new Promise((done) => {
    const reader = new FileReader()
    reader.onload = () => done(reader.result.slice(reader.result.indexOf(',') + 1))
    reader.readAsDataURL(blob)
})
export async function askGemini(token, prompt, audio = []) {
    const parts = await Promise.all(audio.map(async (b) => ({ mimeType: b.type.split(';')[0], data: await base64(b) })))
    const response = await fetch('/api/ai', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ prompt, audio: parts }) })
    if (!response.ok) throw new Error((await response.text()) || 'Không gọi được Gemini.')
    return (await response.json()).text
}
export const login = async (email, password) =>
    (await (await call(null, '?op=login', { method: 'POST', body: JSON.stringify({ email, password }) })).json()).token

const listFiles = async (token) => new Map((await (await call(token)).json()).map((file) => [file.name, file]))
async function download(token, { version, parts, type }) {
    const data = []
    for (let i = 0; i < parts; i++) data.push(await (await call(token, `?version=${version}&part=${i}`)).blob())
    return new Blob(data, { type })
}
/* counts only after the commit */
async function upload(token, name, blob, description) {
    const version = crypto.randomUUID()
    const parts = Math.ceil(blob.size / PART)
    for (let i = 0; i < parts; i++) await call(token, `?version=${version}&part=${i}`, { method: 'PUT', body: blob.slice(i * PART, (i + 1) * PART) })
    await call(token, '?op=commit', { method: 'POST', body: JSON.stringify({ name, version, parts, size: blob.size, type: blob.type, description }) })
}

async function syncRecords(token, remote) {
    let local = await store.readAll()
    const incoming = Object.fromEntries(STORES.map((k) => [k, []]))
    for (const k of STORES) {
        const file = remote.get(`store-${k}.json`)
        if (file && file.description !== stampOf(local[k])) incoming[k] = JSON.parse(await (await download(token, file)).text())
    }
    const backup = JSON.stringify({ app: 'englishgym', ...incoming })
    const received = await store.openBackup({ text: async () => backup })
    local = await store.readAll()
    for (const k of STORES) {
        const name = `store-${k}.json`
        const file = remote.get(name)
        const stamp = stampOf(local[k])
        if (file ? file.description === stamp : !local[k].length) continue
        await upload(token, name, new Blob([JSON.stringify(local[k])], { type: 'application/json' }), stamp)
    }
    return { received, local }
}

async function syncBlobs(token, remote, wanted) {
    for (const [key, size] of wanted) {
        const name = 'file-' + key
        const file = remote.get(name)
        const value = await store.getAudio(key)
        const blob = value instanceof Blob ? value : value?.blob
        // a replaced PDF keeps its name, so compare sizes
        const stale = file && size != null && file.size !== size
        if (blob && (!file || (stale && blob.size === size))) {
            const details = value instanceof Blob ? { file: value.name ?? key } : { ...value, blob: undefined }
            await upload(token, name, blob, JSON.stringify(details))
        } else if (file && !stale && (!blob || (size != null && blob.size !== size))) {
            const data = await download(token, file)
            const { file: fileName, ...details } = JSON.parse(file.description)
            await store.saveAudio(key, fileName ? new File([data], fileName, { type: data.type }) : { ...details, blob: data })
        }
    }
    for (const name of remote.keys()) {
        if (name.startsWith('file-') && !wanted.has(name.slice(5))) await call(token, `?name=${encodeURIComponent(name)}`, { method: 'DELETE' })
    }
}

/* resetSeen keeps a restored backup from being cleared again */
export async function sync(token, resetSeen = 0) {
    const remote = await listFiles(token)
    const reset = Number(remote.get('reset')?.description ?? 0)
    if (reset > resetSeen) await store.clearUpTo(reset)
    const { received, local } = await syncRecords(token, remote)
    await syncBlobs(token, remote, syncFiles(local))
    return { received, reset }
}
export async function clear(token, at) {
    await upload(token, 'reset', new Blob([]), String(at))
    for (const name of (await listFiles(token)).keys()) {
        if (name !== 'reset') await call(token, `?name=${encodeURIComponent(name)}`, { method: 'DELETE' })
    }
}
