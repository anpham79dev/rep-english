// Canh luật ai được gọi ai. Sai là test đỏ, khỏi phải nhớ.
import { readdirSync, readFileSync } from 'node:fs'
import { join, posix, relative, sep } from 'node:path'

const base = ['contracts', 'core']
const MAY: Record<string, string[]> = {
    contracts: [],
    core: ['contracts'],
    data: base,
    jobs: [...base, 'data'],
    ai: [...base, 'data'],
    sync: [...base, 'data'],
    ui: base,
    frames: [...base, 'ui'],
    features: [...base, 'data', 'jobs', 'ai', 'sync', 'ui', 'frames'],
    app: [...base, 'data', 'jobs', 'ai', 'sync', 'ui', 'frames', 'features'],
}
export function check(root: string): string[] {
    const bad: string[] = []
    for (const f of readdirSync(root, { recursive: true, withFileTypes: true })) {
        if (!f.isFile() || !/\.(ts|svelte)$/.test(f.name)) continue
        const from = relative(root, join(f.parentPath, f.name)).split(sep).join('/')
        const [layer, room] = from.split('/')
        const code = readFileSync(join(root, from), 'utf8')
        if (code.includes('{@html'))
            bad.push(`${from} chèn thẳng HTML, chữ do AI viết có thể chạy mã`)
        if (/^import (?!type\b)[^\n]*contracts\/item/m.test(code))
            bad.push(`${from} phải dùng import type với contracts/item, không thì Zod lọt vào web`)
        if (!(layer! in MAY)) continue // code cũ và file ở gốc src: main, worker
        for (const [, path] of code.matchAll(/(?:from|import\(?)\s*'(\.[^']+)'/g)) {
            const to = posix.join(posix.dirname(from), path!)
            const [toLayer, toRoom] = to.split('/')
            const sameRoom = toLayer === layer && (layer !== 'features' || toRoom === room)
            if (toLayer! in MAY && !sameRoom && !MAY[layer!]!.includes(toLayer!))
                bad.push(`${from} không được gọi ${to}`)
        }
    }
    return bad
}
if (import.meta.main) {
    const bad = check(process.argv[2] ?? 'src')
    console.log(bad.join('\n') || 'Đúng luật')
    process.exitCode = bad.length ? 1 : 0
}
