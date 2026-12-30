import 'fake-indexeddb/auto'
import test from 'node:test'
import assert from 'node:assert/strict'
import { replay } from '../src/core/levels.ts'
import { openDb } from '../src/data/db.ts'
import type { Word } from '../src/contracts/content.ts'
import { page } from '../src/data/page.ts'
import { makeQueue } from '../src/jobs/queue.ts'
import { Later, Never } from '../src/core/errors.ts'
import type { Job } from '../src/contracts/job.ts'

const rnd = (seed: number) => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32
test('phân trang: đi hết không sót, không lặp, kể cả khi trùng thứ hạng và có dòng mới chen vào', async () => {
    const db = await openDb('page')
    const word = (i: number, rank: number): Word => ({
        id: 'w' + String(i).padStart(4, '0'),
        word: 'x',
        vi: 'x',
        topic: i % 2 ? 'office' : 'bank',
        layer: 'a',
        rank,
        family: [],
        phrases: [],
        examples: [],
    })
    const all = Array.from({ length: 401 }, (_, i) => word(i, Math.floor(i / 7)))
    for (const w of all) await db.put('words', w)
    const want = all
        .filter((w) => w.topic === 'office')
        .sort((a, b) => a.rank - b.rank || (a.id < b.id ? -1 : 1))
        .map((w) => w.id)
    for (const newest of [false, true])
        for (const size of [1, 7, 50, 200, 500]) {
            const got: string[] = []
            let after: IDBValidKey | null = null
            do {
                const p = await page(db, 'words', 'topic', ['office'], { after, size, newest })
                got.push(...p.rows.map((w) => w.id))
                after = p.after
            } while (after)
            assert.deepEqual(got, newest ? [...want].reverse() : want)
        }
    const first = await page(db, 'words', 'topic', ['office'], { size: 50 })
    await db.put('words', { ...word(9001, -1), topic: 'office' })
    const second = await page(db, 'words', 'topic', ['office'], { size: 50, after: first.after })
    assert.deepEqual(
        [...first.rows, ...second.rows].map((w) => w.id),
        want.slice(0, 100),
    )
})
test('hàng đợi: tắt máy bất cứ lúc nào vẫn không mất, không trùng', async () => {
    class Crash extends Error {
        name = 'Crash'
    }
    let crashes = 0,
        calls = 0
    for (let k = 1; k <= 60; k++) {
        const r = rnd(k),
            db = await openDb('q' + k)
        let t = 1e12
        const handler = async (job: Job) => {
            calls++
            const x = r()
            if (x < 0.15) {
                crashes++
                throw new Crash()
            }
            if (x < 0.35) throw new Error('mạng')
            if (x < 0.42) throw new Later(t + 36e5)
            await 0
            return [
                {
                    id: 'ev-' + job.once,
                    day: 'd',
                    kind: 'say' as const,
                    point: 'p',
                    via: 'say' as const,
                    ok: job.once.length === 2 ? (1 as const) : (0 as const),
                },
            ]
        }
        // Bọc kho để máy có thể tắt ngay trước hoặc ngay sau lúc ghi kết quả.
        const shaky = new Proxy(db, {
            get: (d, p) =>
                p === 'transaction'
                    ? (s: any, m: any) => {
                          if (Array.isArray(s) && r() < 0.1) {
                              crashes++
                              throw new Crash()
                          }
                          return d.transaction(s, m)
                      }
                    : typeof (d as any)[p] === 'function'
                      ? (d as any)[p].bind(d)
                      : (d as any)[p],
        })
        const start = () => [
            makeQueue(shaky as any, { say: handler }, () => t, r),
            makeQueue(shaky as any, { say: handler }, () => t, r),
        ]
        let tabs = start()
        for (let i = 0; i < 25; i++)
            await makeQueue(db, {}, () => t, r).add({
                once: 'j' + (i % 20),
                lane: 'ai',
                kind: 'say',
                data: i,
                prio: (i % 3) as 0 | 1 | 2,
            })
        for (let round = 0; round < 4000 && (await db.count('jobs')); round++) {
            const done = await Promise.allSettled(tabs.map((q) => q.step('ai')))
            if (done.some((d) => d.status === 'rejected')) tabs = start()
            if (done.every((d) => d.status === 'fulfilled' && !d.value)) t += 6e5
            for (const j of await db.getAll('jobs'))
                if (j.state === 'dead')
                    await db.put('jobs', { ...j, state: 'wait', tries: 0, runAt: t })
        }
        assert.equal(await db.count('jobs'), 0)
        assert.deepEqual(
            (await db.getAllKeys('events')).sort(),
            Array.from({ length: 20 }, (_, i) => 'ev-j' + i).sort(),
        )
        // Bậc của điểm và tổng của ngày cũng phải đúng, không chỉ đủ dòng.
        assert.deepEqual(await db.get('points', 'p'), replay('p', await db.getAll('events')))
        assert.deepEqual(await db.get('days', 'd'), { day: 'd', n: 20, ok: 10, ms: 0 })
        db.close()
    }
    console.log(`   đã tắt máy đột ngột ${crashes} lần trong ${calls} lần làm`)
    assert.ok(crashes > 300)
})
test('hàng đợi: việc gấp trước, gộp trùng, hết hạn thì bỏ, lỗi không cứu được thì dừng', async () => {
    const db = await openDb('q-rules')
    let t = 1e12
    const seen: unknown[] = []
    const q = makeQueue(
        db,
        {
            ok: async (j) => (seen.push(j.data), []),
            bad: async () => {
                throw new Never('sai khoá')
            },
        },
        () => t,
    )
    await q.add({ once: 'drive', lane: 'net', kind: 'ok', data: 1, prio: 2 })
    await q.add({ once: 'drive', lane: 'net', kind: 'ok', data: 2, prio: 2 })
    await q.add({ once: 'now', lane: 'net', kind: 'ok', data: 'gấp', prio: 0 })
    await q.add({ once: 'old', lane: 'net', kind: 'ok', data: 'cũ', prio: 1, until: t + 10 })
    t += 20
    while (await q.step('net'));
    assert.deepEqual(seen, ['gấp', 2])
    assert.equal((await db.getAll('jobs')).find((j) => j.once === 'old')?.state, 'dead')
    await q.add({ once: 'x', lane: 'ai', kind: 'bad', data: 0 })
    await q.step('ai')
    assert.equal((await db.getAll('jobs')).find((j) => j.once === 'x')?.state, 'dead')
    // Có việc mới tới đúng lúc đang làm thì làm lại một lần nữa.
    const again: unknown[] = []
    const q2 = makeQueue(
        db,
        {
            push: async (j) => {
                again.push(j.data)
                if (again.length === 1)
                    await q2.add({ once: 'p', lane: 'net', kind: 'push', data: 'mới' })
                return []
            },
        },
        () => t,
    )
    await q2.add({ once: 'p', lane: 'net', kind: 'push', data: 'đầu' })
    while (await q2.step('net'));
    assert.deepEqual(again, ['đầu', 'mới'])
})
test('hàng đợi: dữ liệu mới xếp vào lúc việc cũ hỏng thì vẫn còn', async () => {
    const db = await openDb('q-fail')
    const t = 1e12
    for (const error of [new Later(t + 1000), new Error('mạng'), new Never('hỏng')]) {
        const q = makeQueue(
            db,
            {
                k: async () => {
                    // Không đợi, để lệnh xếp chen vào đúng lúc đang ghi lần hỏng.
                    await q.add({ once: 'o', lane: 'net', kind: 'k', data: 'giữa' })
                    void q.add({ once: 'o', lane: 'net', kind: 'k', data: 'mới' })
                    throw error
                },
            },
            () => t,
        )
        await q.add({ once: 'o', lane: 'net', kind: 'k', data: 'cũ' })
        await q.step('net')
        const [job] = await db.getAll('jobs')
        assert.equal(job!.data, 'mới')
        assert.equal(job!.state, 'wait')
        await db.clear('jobs')
    }
})
