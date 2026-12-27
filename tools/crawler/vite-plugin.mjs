// Nút Cào bài: chạy các bước cào ngay trong server phát triển. Bản build không có phần này.
import { spawn } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { read, resolve } from './shared.mjs'

const STEPS = [['1-download'], ['2-extract'], ['4-generate'], ['5-filter'], ['6-review', 'export']]
const SAVE_STEPS = [['6-review', 'import'], ['7-export']]
let running = false

/** Các lô đã xuất mà chưa có câu trả lời. */
const pendingBatches = () =>
    !existsSync(resolve('work/review/')) ? [] : readdirSync(resolve('work/review/'))
        .filter((f) => f.endsWith('.prompt.txt') && !existsSync(resolve('work/review/' + f.replace('.prompt.', '.answer.'))))
        .map((f) => f.replace('.prompt.txt', ''))
        .map((name) => ({ name, count: read(`work/review/${name}.json`).length, prompt: readFileSync(resolve(`work/review/${name}.prompt.txt`), 'utf8') }))

const runStep = ([file, ...args], log) =>
    new Promise((ok, fail) => {
        const child = spawn(process.execPath, [`${file}.mjs`, ...args], { cwd: fileURLToPath(resolve('.')) })
        child.stdout.on('data', log)
        child.stderr.on('data', log)
        child.on('error', fail)
        child.on('close', (code) => (code ? fail(new Error(`Bước ${file} bị lỗi. Chưa cài thì chạy npm install trong tools/crawler.`)) : ok()))
    })

async function readBody(req) {
    let text = ''
    for await (const chunk of req) text += chunk
    return JSON.parse(text || '{}')
}

async function handle(req, res) {
    if (req.method === 'GET') return res.setHeader('Content-Type', 'application/json').end(JSON.stringify(pendingBatches()))
    // Header riêng buộc trình duyệt hỏi trước, nên trang web khác không gọi lén được.
    if (req.method !== 'POST' || req.headers['x-englishgym'] !== '1') return res.writeHead(403).end()
    if (running) return res.writeHead(409).end('Đang chạy rồi, đợi xong đã.')
    running = true
    try {
        const { name, answer } = await readBody(req)
        if (name) {
            if (!pendingBatches().some((b) => b.name === name)) return res.writeHead(404).end('Không thấy lô này.')
            writeFileSync(resolve(`work/review/${name}.answer.txt`), String(answer))
        }
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' })
        for (const step of name ? SAVE_STEPS : STEPS) await runStep(step, (chunk) => res.write(chunk))
        res.end('Xong.\n')
    } catch (e) {
        res.end('LỖI: ' + e.message + '\n')
    } finally {
        running = false
    }
}

const send = (load) => async (req, res) => {
    if (req.method !== 'POST' || req.headers['x-englishgym'] !== '1') return res.writeHead(403).end()
    try {
        // Nạp lúc bấm, để máy chưa cài thư viện cào vẫn mở được web.
        res.setHeader('Content-Type', 'application/json').end(JSON.stringify(await load()))
    } catch (e) {
        res.writeHead(500).end(e.code === 'ERR_MODULE_NOT_FOUND' ? 'chạy npm install trong tools/crawler trước.' : e.message)
    }
}

export const crawler = () => ({
    name: 'englishgym-crawler',
    apply: 'serve',
    configureServer: ({ middlewares }) => void middlewares.use('/api/crawl', handle).use('/api/exams', send(async () => (await import('./exams.mjs')).crawlExams())).use('/api/tasks', send(async () => (await import('./tasks.mjs')).crawlTasks())),
})
