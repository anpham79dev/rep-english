import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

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
            // skip the huge personal test bank and .woff
            const list = files.filter((f) => !/^build\/exam.*\.(json|pdf)$|\.woff$/.test(f)).map((f) => (f === 'index.html' ? './' : f))
            const code = readFileSync('src/sw.js', 'utf8')
                .replace('__VERSION__', hash.digest('hex').slice(0, 10))
                .replace("'__FILES__'", JSON.stringify(list))
            writeFileSync('dist/sw.js', code)
        },
    }
}

const { version } = JSON.parse(readFileSync('package.json', 'utf8'))

// so a build needs no tools/
const loadCrawler = async () => (await import(new URL('./tools/crawler/vite-plugin.mjs', import.meta.url).href)).crawler()

const loadDevSync = async (mode) => (await import(new URL('./tools/dev-sync.mjs', import.meta.url).href)).devSync(mode)

export default defineConfig(async ({ command, mode }) => ({
    define: { __APP_VERSION__: JSON.stringify(version) },
    appType: 'mpa',
    base: './',
    plugins: [svelte(), serviceWorker(), command === 'serve' && (await loadCrawler()), command === 'serve' && (await loadDevSync(mode))],
    build: { assetsDir: 'build' },
    // IndexedDB belongs to the address; never expose to the LAN
    server: {
        host: 'localhost', port: 3000, strictPort: true,
        watch: { ignored: ['**/tools/crawler/raw/exam-*.html'] },
    },
    preview: { host: 'localhost', port: 3000, strictPort: true },
}))
