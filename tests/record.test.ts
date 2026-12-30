import 'fake-indexeddb/auto'
import test from 'node:test'
import assert from 'node:assert/strict'
import { openDB } from 'idb'
import { makeIds } from '../src/core/id.ts'
import { live, replay } from '../src/core/levels.ts'
import { openDb, STORES } from '../src/data/db.ts'
import { page } from '../src/data/page.ts'
import { makeRecord, rebuild, receive } from '../src/data/record.ts'

const rnd = (seed: number) => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32
test('hai máy học khi mất mạng rồi gộp: mọi con số giống hệt nhau và đúng như tính lại từ đầu', async () => {
    for (let k = 1; k <= 25; k++) {
        const r = rnd(k),
            dbs = [await openDb(`a${k}`), await openDb(`b${k}`)]
        let t = 1798761600000
        const rec = dbs.map((db, i) =>
            makeRecord(
                db,
                makeIds('m' + i, () => t),
            ),
        )
        const sync = async () => {
            const [a, b] = await Promise.all(dbs.map((d) => d.getAll('events')))
            await receive(dbs[0]!, b!)
            await receive(dbs[1]!, a!)
            await receive(dbs[1]!, a!)
        }
        for (let i = 0; i < 120; i++) {
            t += r() * 4e7
            const m = r() < 0.5 ? 0 : 1,
                day = new Date(t).toISOString().slice(0, 10)
            const mine = (await dbs[m]!.getAll('events')).filter((e) => e.kind === 'answer')
            if (r() < 0.12 && mine.length) {
                const old = mine[Math.floor(r() * mine.length)]!
                await rec[m]!({ day, kind: 'void', point: old.point, ref: old.id })
            } else
                await rec[m]!({
                    day,
                    kind: 'answer',
                    point: 'p' + Math.floor(r() * 6),
                    via: (['read', 'write', 'say'] as const)[Math.floor(r() * 3)],
                    free: r() < 0.5 ? 1 : 0,
                    ok: r() < 0.7 ? 1 : 0,
                    sure: Math.floor(r() * 3) as 0,
                    ms: 1000,
                })
            if (r() < 0.05) await sync()
        }
        await sync()
        const [a, b] = await Promise.all(
            dbs.map(async (d) => ({
                points: await d.getAll('points'),
                days: await d.getAll('days'),
            })),
        )
        assert.deepEqual(a, b)
        const log = await dbs[0]!.getAll('events')
        for (const p of a!.points)
            assert.deepEqual(
                p,
                replay(
                    p.point,
                    log.filter((e) => e.point === p.point),
                ),
            )
        const good = live(log)
        for (const d of a!.days) assert.equal(d.n, good.filter((e) => e.day === d.day).length)
    }
})
test('nâng cấp kho: thêm ngăn và chỉ mục, việc cũ còn nguyên', async () => {
    const old = await openDB('up', 1, {
        upgrade: (d) =>
            void d.createObjectStore('events', { keyPath: 'id' }).createIndex('day', ['day', 'id']),
    })
    for (let i = 0; i < 50; i++)
        await old.put('events', { id: 'e' + i, day: 'd', kind: 'answer', point: 'p', ref: 'q' })
    old.close()
    const db = await openDb('up', 2)
    assert.deepEqual([...db.objectStoreNames].sort(), Object.keys(STORES).sort())
    assert.equal(await db.count('events'), 50)
    assert.equal(
        (await db.getAllFromIndex('events', 'point', IDBKeyRange.bound(['p'], ['p', []]) as never))
            .length,
        50,
    )
})
test('Sổ lỗi: lấy theo nhóm, lỗi hại nhất đứng đầu', async () => {
    const db = await openDb('log')
    let t = 1e12
    const rec = makeRecord(
        db,
        makeIds('x', () => ++t),
    )
    for (const [p, bad] of [
        ['nhe', 1],
        ['nang', 5],
        ['vua', 3],
    ] as const)
        for (let i = 0; i < 6; i++)
            await rec({ day: 'd', kind: 'answer', point: p, via: 'read', ok: i < 6 - bad ? 1 : 0 })
    assert.deepEqual(
        (await page(db, 'points', 'group', ['wrong'], { newest: true })).rows.map((x) => x.point),
        ['nang', 'vua', 'nhe'],
    )
})
test('bỏ một việc thì Sổ lỗi và tổng ngày cùng giảm, dù không ghi kèm điểm yếu', async () => {
    const db = await openDb('void')
    let t = 1e12
    const rec = makeRecord(
        db,
        makeIds('x', () => ++t),
    )
    const e = await rec({ day: 'd', kind: 'say', point: 'p', via: 'say', ok: 0 })
    await rec({ day: 'e', kind: 'void', ref: e.id })
    assert.equal((await db.get('points', 'p'))!.wrong, 0)
    assert.equal(await db.get('days', 'd'), undefined)
})
test('tính lại từ đầu ra đúng như cộng dồn, và dọn dòng thừa', async () => {
    const db = await openDb('rebuild')
    const r = rnd(7)
    let t = 1e12
    const rec = makeRecord(
        db,
        makeIds('x', () => ++t),
    )
    for (let i = 0; i < 200; i++) {
        const e = await rec({
            day: 'd' + Math.floor(i / 20),
            kind: 'answer',
            point: 'p' + (i % 7),
            via: 'read',
            ok: r() < 0.7 ? 1 : 0,
            ms: 10,
        })
        if (r() < 0.1) await rec({ day: 'd' + Math.floor(i / 20), kind: 'void', ref: e.id })
    }
    const only = await rec({ day: 'z', kind: 'answer', point: 'bỏ hết', via: 'read', ok: 0 })
    await rec({ day: 'z', kind: 'void', ref: only.id })
    const read = async () => [await db.getAll('points'), await db.getAll('days')]
    const want = await read()
    await db.put('days', { day: 'thừa', n: 9, ok: 9, ms: 9 })
    await rebuild(db)
    assert.deepEqual(await read(), want)
})
