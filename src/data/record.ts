import type { IDBPTransaction } from 'idb'
import type { StudyEvent } from '../contracts/event.ts'
import type { DayTotal } from '../contracts/state.ts'
import { add, empty, live, replay } from '../core/levels.ts'
import type { Db, Schema } from './db.ts'

const all = (key: string) => IDBKeyRange.bound([key], [key, []]) as never
const count = (day: string, events: StudyEvent[]): DayTotal => {
    const done = live(events).filter((e) => e.ok !== undefined)
    return {
        day,
        n: done.length,
        ok: done.filter((e) => e.ok).length,
        ms: done.reduce((s, e) => s + (e.ms ?? 0), 0),
    }
}

/** Cửa duy nhất để ghi việc vừa làm. Việc, bậc của điểm và dòng tổng của ngày vào kho cùng một lúc. */
export const makeRecord = (db: Db, nextId: () => string) => async (x: Omit<StudyEvent, 'id'>) => {
    const e: StudyEvent = { ...x, id: nextId() }
    if (e.kind === 'void') {
        // Phải mang theo điểm của việc bị bỏ, không thì Sổ lỗi vẫn tính lỗi đó.
        const point = e.ref && (await db.get('events', e.ref))?.point
        if (point) e.point = point
        await receive(db, [e])
        return e
    }
    const tx = db.transaction(['events', 'points', 'days'], 'readwrite')
    const [events, points, days] = [
        tx.objectStore('events'),
        tx.objectStore('points'),
        tx.objectStore('days'),
    ]
    await events.put(e)
    if (e.point) {
        const next = add((await points.get(e.point)) ?? empty(e.point), e)
        await points.put(next ?? replay(e.point, await events.index('point').getAll(all(e.point))))
    }
    if (e.ok !== undefined) {
        const d = (await days.get(e.day)) ?? { day: e.day, n: 0, ok: 0, ms: 0 }
        await days.put({ day: e.day, n: d.n + 1, ok: d.ok + e.ok, ms: d.ms + (e.ms ?? 0) })
    }
    await tx.done
    return e
}

export type LearnTx = IDBPTransaction<Schema, ('events' | 'points' | 'days')[], 'readwrite'>

/** Ghi một loạt việc rồi tính lại đúng những điểm và những ngày bị đụng tới. Ghi trùng cũng không sao. */
export async function apply(tx: LearnTx, incoming: StudyEvent[]) {
    const events = tx.objectStore('events')
    const points = new Set<string>()
    const days = new Set<string>()
    for (const e of incoming) {
        if (await events.getKey(e.id)) continue
        await events.put(e)
        // Bỏ một việc thì ngày cần đếm lại là ngày của việc bị bỏ, không phải hôm nay.
        const old = e.kind === 'void' && e.ref ? await events.get(e.ref) : undefined
        if (e.point) points.add(e.point)
        days.add(old?.day ?? e.day)
    }
    for (const p of points) {
        await tx.objectStore('points').put(replay(p, await events.index('point').getAll(all(p))))
    }
    for (const day of days) {
        const done = await events.index('day').getAll(all(day))
        const linked = await Promise.all(done.map((e) => events.index('ref').getAll(all(e.id))))
        const voids = linked.flat().filter((e) => e.kind === 'void')
        const kept = done.filter((e) => e.kind !== 'void')
        const total = count(day, [...kept, ...voids])
        await (total.n ? tx.objectStore('days').put(total) : tx.objectStore('days').delete(day))
    }
}

/** Tính lại mọi điểm và mọi ngày từ đầu. Chỉ chạy khi đổi công thức hoặc mới chép dữ liệu sang. */
export async function rebuild(db: Db) {
    // Đọc và ghi trong cùng một lần, để việc vừa ghi xen vào không bị tính sót.
    const tx = db.transaction(['events', 'points', 'days'], 'readwrite')
    const events = await tx.objectStore('events').getAll()
    const points = Map.groupBy(events.filter((e) => e.point), (e) => e.point!)
    const days = Map.groupBy(live(events).filter((e) => e.ok !== undefined), (e) => e.day)
    await Promise.all([tx.objectStore('points').clear(), tx.objectStore('days').clear()])
    for (const [p, own] of points) tx.objectStore('points').put(replay(p, own))
    for (const [day, own] of days) tx.objectStore('days').put(count(day, own))
    await tx.done
    return { points: points.size, days: days.size }
}

/** Nhận việc từ máy khác, từ bản sao, hoặc một lần bỏ việc cũ. Nhận hai lần cũng như một lần. */
export async function receive(db: Db, incoming: StudyEvent[]) {
    const tx = db.transaction(['events', 'points', 'days'], 'readwrite')
    await apply(tx, incoming)
    await tx.done
}
