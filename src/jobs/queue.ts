import type { Db } from '../data/db.ts'
import type { StudyEvent } from '../contracts/event.ts'
import type { Job } from '../contracts/job.ts'
import { Later, Never } from '../core/errors.ts'
import { apply, type LearnTx } from '../data/record.ts'

export type Handler = (job: Job) => Promise<StudyEvent[]>

const WAIT = [5e3, 3e4, 12e4, 6e5, 36e5, 216e5] // 5 giây, 30 giây, 2 phút, 10 phút, 1 giờ, 6 giờ
const HOLD = 9e4

export function makeQueue(
    db: Db,
    handlers: Record<string, Handler>,
    now = Date.now,
    random = Math.random,
) {
    /** Xếp một việc. Trùng khoá thì gộp vào việc đang chờ, không thêm dòng mới. */
    async function add(
        job: Pick<Job, 'once' | 'lane' | 'kind' | 'data'> &
            Partial<Pick<Job, 'prio' | 'runAt' | 'until'>>,
    ) {
        const tx = db.transaction('jobs', 'readwrite')
        const old = await tx.store.index('once').get(job.once)
        const fresh: Job = {
            id: crypto.randomUUID(),
            prio: 1,
            runAt: now(),
            tries: 0,
            state: 'wait',
            ...job,
        }
        if (!old || old.state === 'dead') await tx.store.put({ ...fresh, id: old?.id ?? fresh.id })
        else if (old.state === 'doing') await tx.store.put({ ...old, data: job.data, again: 1 })
        else
            await tx.store.put({
                ...old,
                data: job.data,
                prio: Math.min(old.prio, fresh.prio) as Job['prio'],
                runAt: Math.min(old.runAt, fresh.runAt),
            })
        await tx.done
    }
    /** Lấy việc gấp nhất đã tới giờ, đánh dấu đang làm. App tắt giữa chừng thì hết hạn giữ là việc tự quay lại hàng. */
    async function take(lane: Job['lane']): Promise<Job | undefined> {
        const tx = db.transaction('jobs', 'readwrite')
        const next = tx.store.index('next')
        for (const state of ['doing', 'wait'] as const)
            for (const prio of [0, 1, 2] as const) {
                const job = await next.get(
                    IDBKeyRange.bound(
                        [lane, state, prio, 0],
                        [lane, state, prio, now(), []],
                    ) as never,
                )
                if (!job) continue
                if (job.until && job.until < now()) {
                    await tx.store.put({ ...job, state: 'dead', error: 'hết hạn' })
                    continue
                }
                const mine: Job = {
                    ...job,
                    state: 'doing',
                    runAt: now() + HOLD,
                    lease: crypto.randomUUID(),
                }
                await tx.store.put(mine)
                await tx.done
                return mine
            }
        await tx.done
    }
    /** Ghi kết quả và xoá việc trong cùng một lần ghi: hoặc xong cả hai, hoặc chưa có gì. */
    async function finish(job: Job, events: StudyEvent[]) {
        const tx = db.transaction(['jobs', 'events', 'points', 'days'], 'readwrite')
        const jobs = tx.objectStore('jobs')
        const cur = await jobs.get(job.id)
        // Hết hạn giữ mà tab khác đã làm thì bỏ kết quả của mình.
        if (cur && cur.lease === job.lease) {
            await apply(tx as unknown as LearnTx, events)
            const next: Job = { ...cur, state: 'wait', tries: 0, runAt: now(), again: undefined }
            await (cur.again ? jobs.put(next) : jobs.delete(job.id))
        }
        await tx.done
    }
    async function fail(job: Job, e: unknown) {
        // Đọc và ghi trong cùng một lần, để dữ liệu mới xếp vào đúng lúc này không bị đè mất.
        const tx = db.transaction('jobs', 'readwrite')
        const cur = await tx.store.get(job.id)
        if (cur && cur.lease === job.lease) await tx.store.put(afterFail(job, cur, e))
        await tx.done
    }
    function afterFail(job: Job, cur: Job, e: unknown): Job {
        const back: Job = { ...cur, state: 'wait', lease: undefined, again: undefined, error: String(e) }
        if (e instanceof Later) return { ...back, runAt: e.at } // hết hạn mức: đợi, không tính là một lần hỏng
        if (e instanceof Never || job.tries >= WAIT.length)
            // Đã có dữ liệu mới thì cho nó một lượt, vì cái hỏng là dữ liệu cũ.
            return cur.again ? { ...back, tries: 0, runAt: now() } : { ...back, state: 'dead' }
        return {
            ...back,
            tries: job.tries + 1,
            runAt: now() + WAIT[job.tries]! * (0.8 + 0.4 * random()),
        }
    }
    /** Làm một việc. Trả về false khi làn này không còn gì tới giờ. */
    async function step(lane: Job['lane']): Promise<boolean> {
        const job = await take(lane)
        if (!job) return false
        try {
            await finish(job, await handlers[job.kind]!(job))
        } catch (e) {
            if ((e as Error).name === 'Crash') throw e // chỉ dùng khi thử tắt máy đột ngột
            await fail(job, e)
        }
        return true
    }
    return { add, step }
}
