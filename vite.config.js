import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { crawler } from './tools/crawler/vite-plugin.mjs'

/** Ghi dist/sw.js kèm danh sách mọi file vừa build, nên thêm file mới không phải sửa gì. */
function serviceWorker() {
    return {
        name: 'englishgym-sw',
        apply: 'build',
        closeBundle() {
            const files = readdirSync('dist', { recursive: true, withFileTypes: true })
                .filter((f) => f.isFile() && f.name !== 'sw.js')
                .map((f) => join(f.parentPath, f.name).replaceAll('\\', '/').replace(/^dist\//, ''))
                .sort()
            const hash = createHash('sha256')
            for (const f of files) hash.update(f).update(readFileSync('dist/' + f))
            // Kho đề cá nhân nặng cả trăm MB và đã nằm trong IndexedDB, nên không giữ thêm một bản.
            // Chữ dạng .woff chỉ dành cho trình duyệt rất cũ.
            const list = files.filter((f) => !/^build\/exam.*\.(json|pdf)$|\.woff$/.test(f)).map((f) => (f === 'index.html' ? './' : f))
            const code = readFileSync('src/sw.js', 'utf8')
                .replace('__VERSION__', hash.digest('hex').slice(0, 10))
                .replace("'__FILES__'", JSON.stringify(list))
            writeFileSync('dist/sw.js', code)
        },
    }
}

const { version } = JSON.parse(readFileSync('package.json', 'utf8'))

export default defineConfig({
    define: { __APP_VERSION__: JSON.stringify(version) },
    // 'mpa' để file thiếu trả về 404, không trả về trang chủ.
    appType: 'mpa',
    base: './',
    plugins: [svelte(), serviceWorker(), crawler()],
    build: { assetsDir: 'build' },
    // Giữ cổng 3000 vì dữ liệu IndexedDB gắn với địa chỉ. Chỉ mở trên máy này, không mở ra mạng LAN.
    server: {
        host: 'localhost', port: 3000, strictPort: true,
        // Caching each source page during a crawl should not reload the exam in progress.
        watch: { ignored: ['**/tools/crawler/raw/exam-*.html'] },
    },
    preview: { host: 'localhost', port: 3000, strictPort: true },
})
