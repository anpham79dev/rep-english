import type { Db } from '../data/db.ts'
import type { StudyEvent } from '../contracts/event.ts'
import type { Job } from '../contracts/job.ts'
import { Later, Never } from '../core/errors.ts'
import { apply, type LearnTx } from '../data/record.ts'

export type Handler = (job: Job) => Promise<StudyEvent[]>

const WAIT = [5e3, 3e4, 12e4, 6e5, 36e5, 216e5]
const HOLD = 9e4

export function makeQueue(
    db: Db,
    handlers: Record<string, Handler>,
    now = Date.now,
    random = Math.random,
) {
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
    /* a dead app's lease expires and the job returns */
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
    async function finish(job: Job, events: StudyEvent[]) {
        const tx = db.transaction(['jobs', 'events', 'points', 'days'], 'readwrite')
        const jobs = tx.objectStore('jobs')
        const cur = await jobs.get(job.id)
        if (cur && cur.lease === job.lease) {
            await apply(tx as unknown as LearnTx, events)
            const next: Job = { ...cur, state: 'wait', tries: 0, runAt: now(), again: undefined }
            await (cur.again ? jobs.put(next) : jobs.delete(job.id))
        }
        await tx.done
    }
    async function fail(job: Job, e: unknown) {
        const tx = db.transaction('jobs', 'readwrite')
        const cur = await tx.store.get(job.id)
        if (cur && cur.lease === job.lease) await tx.store.put(afterFail(job, cur, e))
        await tx.done
    }
    function afterFail(job: Job, cur: Job, e: unknown): Job {
        const back: Job = { ...cur, state: 'wait', lease: undefined, again: undefined, error: String(e) }
        if (e instanceof Later) return { ...back, runAt: e.at } // quota wait is not a failure
        if (e instanceof Never || job.tries >= WAIT.length)
            return cur.again ? { ...back, tries: 0, runAt: now() } : { ...back, state: 'dead' }
        return {
            ...back,
            tries: job.tries + 1,
            runAt: now() + WAIT[job.tries]! * (0.8 + 0.4 * random()),
        }
    }
    async function step(lane: Job['lane']): Promise<boolean> {
        const job = await take(lane)
        if (!job) return false
        try {
            await finish(job, await handlers[job.kind]!(job))
        } catch (e) {
            if ((e as Error).name === 'Crash') throw e
            await fail(job, e)
        }
        return true
    }
    return { add, step }
}
