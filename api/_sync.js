// storage = { put, get, list, del }. A file's details are in its marker path meta/<name>/<details>
import { createHash, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto'

const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url')
const decode = (text) => JSON.parse(Buffer.from(text, 'base64url'))
const sha256 = (data) => createHash('sha256').update(data).digest()
// The token is the key derived from the password. The server only knows its hash, so reading the code cannot forge it.
const derive = (password, salt) => scryptSync(String(password), salt, 32, { N: 2 ** 17, maxmem: 2 ** 28 })
const matches = (key, hash) => timingSafeEqual(sha256(key), Buffer.from(hash, 'hex'))
export const isAllowed = (account, header) => matches(Buffer.from((header ?? '').replace('Bearer ', ''), 'hex'), account.hash)
const fail = (status, message) => new Response(message, { status })

const markers = async (storage, prefix) =>
    (await storage.list(prefix)).map((path) => {
        const [, name, details] = path.split('/')
        return { path, name: decode(name), ...decode(details) }
    })
const partsOf = ({ version, parts }) => Array.from({ length: parts }, (_, i) => `part/${version}/${i}`)
const remove = (storage, files) => files.length && storage.del(files.flatMap((f) => [f.path, ...partsOf(f)]))

export async function handle(request, storage, account, { wait = 1500 } = {}) {
    const query = new URL(request.url).searchParams
    const op = query.get('op')

    if (request.method === 'POST' && op === 'login') {
        const { email, password } = await request.json()
        const key = derive(password, account.salt)
        const ok = matches(key, account.hash) && String(email).trim().toLowerCase() === account.email.toLowerCase()
        if (!ok) {
            await new Promise((done) => setTimeout(done, wait)) // slows down guessing
            return fail(401, 'Sai email hoặc mật khẩu.')
        }
        return Response.json({ token: key.toString('hex') })
    }
    if (!isAllowed(account, request.headers.get('authorization'))) return fail(401, 'Hết phiên đăng nhập, đăng nhập lại.')

    const version = query.get('version')
    const part = query.get('part')
    if (version != null) {
        if (!/^[\w-]{1,64}$/.test(version) || !/^\d{1,4}$/.test(part)) return fail(400, 'Yêu cầu không hợp lệ.')
        const path = `part/${version}/${part}`
        if (request.method === 'PUT') return await storage.put(path, Buffer.from(await request.arrayBuffer())), new Response(null, { status: 204 })
        const data = await storage.get(path)
        return data ? new Response(data) : fail(404, 'Không thấy file.')
    }
    if (request.method === 'GET') return Response.json((await markers(storage, 'meta/')).map(({ path, ...file }) => file))
    if (request.method === 'POST' && op === 'commit') {
        const { name, ...details } = await request.json()
        const prefix = `meta/${encode(name)}/`
        const old = await markers(storage, prefix)
        await storage.put(prefix + encode({ ...details, id: randomUUID() }), Buffer.from('1'))
        await remove(storage, old)
        return new Response(null, { status: 204 })
    }
    if (request.method === 'DELETE') {
        await remove(storage, await markers(storage, `meta/${encode(query.get('name'))}/`))
        return new Response(null, { status: 204 })
    }
    return fail(405, 'Không hỗ trợ.')
}
