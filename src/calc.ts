import type { Api } from './worker.ts'

let worker: Worker | undefined
let n = 0
const waiting = new Map<number, [(x: any) => void, (e: Error) => void]>()
function start() {
    const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
    w.onmessage = ({ data: [id, result, error] }) => {
        const [ok, no] = waiting.get(id)!
        waiting.delete(id)
        error ? no(new Error(error)) : ok(result)
    }
    return w
}
/** Gọi việc ở luồng phụ như gọi hàm thường: await calc.rebuild() */
export const calc = new Proxy({} as Api, {
    get:
        (_, name) =>
        (...args: unknown[]) =>
            new Promise((ok, no) => {
                waiting.set(++n, [ok, no])
                worker ??= start()
                worker.postMessage([n, name, args])
            }),
})
