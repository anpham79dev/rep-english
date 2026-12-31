import test from 'node:test'
import assert from 'node:assert/strict'
import { makeIds } from '../src/core/id.ts'
import { add, empty, level, replay } from '../src/core/levels.ts'
import { allow, nextReset } from '../src/core/quota.ts'
import type { StudyEvent } from '../src/contracts/event.ts'

const rnd = (seed: number) => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32
test('job ids only go forward, even if the clock goes back', () => {
    let t = 1798761600000
    const next = makeIds('ph', () => t)
    const ids = [next(), next(), ((t -= 5000), next()), ((t += 9000), next())]
    assert.deepEqual([...ids].sort(), ids)
    assert.equal(new Set(ids).size, 4)
})
test('running totals match a recount, 300 random histories', () => {
    for (let k = 1; k <= 300; k++) {
        const r = rnd(k)
        let t = 1798761600000
        const id = makeIds('ph', () => t)
        const log: StudyEvent[] = Array.from({ length: 40 }, () => {
            t += r() * 9e7
            return {
                id: id(),
                day: new Date(t).toISOString().slice(0, 10),
                kind: 'answer',
                point: 'p',
                ok: r() < 0.7 ? 1 : 0,
                via: (['read', 'write', 'say'] as const)[Math.floor(r() * 3)],
                free: r() < 0.5 ? 1 : 0,
                sure: Math.floor(r() * 3) as 0 | 1 | 2,
            }
        })
        const one = log.reduce((s, e) => add(s, e)!, empty('p'))
        const mixed = [...log].sort(() => r() - 0.5)
        assert.deepEqual(replay('p', mixed), one)
        assert.equal(add(one, log[3]!), null)
    }
})
test('four levels and the "I did not say that" button', () => {
    const e = (n: number, day: string, x: Partial<StudyEvent>): StudyEvent => ({
        id: '00' + n,
        day,
        kind: 'answer',
        point: 'p',
        ok: 1,
        via: 'read',
        ...x,
    })
    assert.equal(level(empty('p')), 0)
    assert.equal(level(replay('p', [e(1, 'a', {})])), 1)
    assert.equal(level(replay('p', [e(1, 'a', {}), e(2, 'a', { via: 'say' })])), 2)
    const free = ['a', 'b', 'c'].map((d, i) => e(i + 1, d, { via: 'say', free: 1 }))
    assert.equal(level(replay('p', free)), 3)
    assert.equal(
        level(
            replay(
                'p',
                free.map((x) => ({ ...x, day: 'a' })),
            ),
        ),
        2,
    )
    const bad = e(4, 'd', { via: 'say', free: 1, ok: 0 })
    assert.equal(level(replay('p', [...free, bad])), 2)
    assert.equal(
        level(
            replay('p', [
                ...free,
                bad,
                { id: '005', day: 'd', kind: 'void', point: 'p', ref: '004' },
            ]),
        ),
        3,
    )
})
test('the daily quota resets at 15:00 in winter and 14:00 in summer, Vietnam time', () => {
    const vn = (t: number) => new Date(t).toLocaleString('sv', { timeZone: 'Asia/Ho_Chi_Minh' })
    assert.equal(vn(nextReset(Date.parse('2027-01-04T20:00+07:00'))), '2027-01-05 15:00:00')
    assert.equal(vn(nextReset(Date.parse('2027-07-04T20:00+07:00'))), '2027-07-05 14:00:00')
})
test('quota is kept for live use and the per minute limit holds', () => {
    const q = { perMinute: 3, perDay: 100, keep: 40 }
    const now = Date.parse('2027-01-04T20:00+07:00')
    const u = { day: '2027-01-04', count: 60, recent: [] as number[] }
    assert.equal(allow(q, u, now, true).ok, true)
    assert.equal(allow(q, u, now, false).ok, false)
    const r = allow(q, { ...u, recent: [now - 50e3, now - 20e3, now - 10e3] }, now, true)
    assert.deepEqual(r, { ok: false, at: now + 10e3 })
    assert.equal(allow(q, { day: '2027-01-03', count: 100, recent: [] }, now, false).ok, true)
})
