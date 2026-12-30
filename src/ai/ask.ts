import { allow, type Quota, type Used } from '../core/quota.ts'
import { Later, Never } from '../core/errors.ts'

export interface Task<T> {
    id: string // 'fix-speech'
    version: number // sửa lời dặn thì tăng số này, kết quả cũ tự hết hiệu lực
    prompt: (input: string) => string
    parse: (text: string) => T | null // null là AI trả về sai hình dạng
    keep: boolean // có cất lại để lần sau khỏi gọi không
}
interface Deps {
    model: string
    quota: Quota
    used: { get: () => Promise<Used>; add: (at: number) => Promise<void> }
    cache: {
        get: (key: string) => Promise<unknown>
        set: (key: string, value: unknown) => Promise<void>
    }
    call: (prompt: string, signal?: AbortSignal, audio?: Blob) => Promise<string>
    now: () => number
}
const sha = async (x: BufferSource) =>
    [...new Uint8Array(await crypto.subtle.digest('SHA-256', x))]
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')

/** Cửa duy nhất để gọi AI: tìm trong cache, gộp câu hỏi trùng, giữ nhịp, kiểm hình dạng, hỏi lại một lần. */
export function makeAsk(d: Deps) {
    const running = new Map<string, Promise<unknown>>()
    return async function ask<T>(
        task: Task<T>,
        input: string,
        { live = true, signal, audio }: { live?: boolean; signal?: AbortSignal; audio?: Blob } = {},
    ): Promise<T> {
        const sound = audio ? await sha(await audio.arrayBuffer()) : ''
        const parts = [task.id, task.version, d.model, input.trim().replace(/\s+/g, ' '), sound]
        const key = await sha(new TextEncoder().encode(parts.join('|')))
        const hit = task.keep ? await d.cache.get(key) : undefined
        if (hit !== undefined) return hit as T
        if (running.has(key)) return running.get(key) as Promise<T>
        const run = async () => {
            for (const extra of [
                '',
                '\nReturn only lines in the exact form above. No other text.',
            ]) {
                const room = allow(d.quota, await d.used.get(), d.now(), live)
                if (!room.ok) throw new Later(room.at)
                await d.used.add(d.now())
                const out = task.parse(await d.call(task.prompt(input) + extra, signal, audio))
                if (out === null) continue
                if (task.keep) await d.cache.set(key, out)
                return out
            }
            throw new Never('AI trả về sai hình dạng hai lần')
        }
        const p = run().finally(() => running.delete(key))
        running.set(key, p)
        return p
    }
}
