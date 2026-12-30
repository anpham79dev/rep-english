// Luồng phụ: việc nặng chạy ở đây, màn hình không bao giờ phải chờ.
import { openDb } from './data/db.ts'
import { rebuild } from './data/record.ts'

const api = {
    rebuild: async () => rebuild(await openDb()),
}
export type Api = typeof api
self.onmessage = async ({ data: [id, name, args] }) => {
    try {
        postMessage([id, await (api as any)[name](...args)])
    } catch (e) {
        postMessage([id, null, String(e)])
    }
}
