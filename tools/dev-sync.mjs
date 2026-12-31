import { createHash } from 'node:crypto'
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'
import { handle } from '../api/_sync.js'
import { handle as handleAI } from '../api/_ai.js'
import { account } from '../api/_account.js'

const folder = new URL('../.sync/', import.meta.url)
// paths are too long for file names
const fileOf = (path) => new URL(createHash('sha256').update(path).digest('hex'), folder)
const folderStorage = {
    async put(path, body) {
        await mkdir(folder, { recursive: true })
        await writeFile(fileOf(path), body)
        await writeFile(new URL(fileOf(path).href + '.path'), path)
    },
    get: (path) => readFile(fileOf(path)).catch(() => null),
    async list(prefix) {
        const names = (await readdir(folder).catch(() => [])).filter((n) => n.endsWith('.path'))
        const paths = await Promise.all(names.map((n) => readFile(new URL(n, folder), 'utf8')))
        return paths.filter((p) => p.startsWith(prefix))
    },
    del: (paths) => Promise.all(paths.flatMap((p) => [rm(fileOf(p), { force: true }), rm(new URL(fileOf(p).href + '.path'), { force: true })])),
}

export const devSync = (mode) => ({
    name: 'englishgym-sync',
    apply: 'serve',
    async configureServer({ middlewares }) {
        const env = loadEnv(mode, process.cwd(), '')
        let storage = folderStorage
        if (env.BLOB_READ_WRITE_TOKEN) {
            process.env.BLOB_READ_WRITE_TOKEN = env.BLOB_READ_WRITE_TOKEN
            storage = (await import('../api/_blob.js')).blobStorage
        }
        const route = (path, answer) => middlewares.use(path, async (req, res) => {
            try {
                const chunks = []
                for await (const chunk of req) chunks.push(chunk)
                const body = ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks)
                const request = new Request('http://localhost' + path + req.url.replace(/^\//, ''), { method: req.method, headers: req.headers, body })
                const response = await answer(request)
                res.writeHead(response.status, Object.fromEntries(response.headers))
                res.end(Buffer.from(await response.arrayBuffer()))
            } catch (e) {
                res.writeHead(500).end(e.message)
            }
        })
        route('/api/sync', (request) => handle(request, storage, account))
        route('/api/ai', (request) => handleAI(request, account, env))
    },
})
