import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { bankItem, cardItems, mixTypes, seeded, take, parseMistakes, toItem, weekOf } from '../src/lib/practice.js'
import { grade } from '../src/core/grade.ts'
import { Item } from '../src/contracts/item.ts'

const json = (name) => JSON.parse(readFileSync(new URL(`../public/content/${name}.json`, import.meta.url)))
const plan = json('plan')
const samples = json('items')

const solve = (item) =>
    item.frame === 'choose' ? item.right.map(String)
    : item.steps ? item.steps.map((s) => s.answers[0])
    : item.pairs ? item.pairs.map((p) => p[1])
    : item.blanks ? item.blanks.map((b) => b.answers[0])
    : item.hits ? item.hits.map((h) => String(h.word))
    : item.presses ? item.presses.reduce((done, step) => [...done, String(step.find((b) => !done.includes(String(b))))], [])
    : item.parts ?? [item.answers?.[0] ?? (item.grade === 'rule' ? 'ok' : item.source)]

test('every sample exercise is valid and its answer is accepted', () => {
    for (const [n, list] of Object.entries(samples)) {
        const type = plan.types.find((t) => t.n === Number(n))
        for (const [i, raw] of list.entries()) {
            const item = toItem(type, raw, i)
            assert.ok(Item.safeParse({ point: `type:${n}`, ...item }).success, `type ${n}: ${Item.safeParse({ point: `type:${n}`, ...item }).error?.message}`)
            assert.ok(grade(item, solve(item))?.every(Boolean), `type ${n} rejects its own answer`)
        }
    }
})

test('cards get harder with the review level', () => {
    const cards = [0, 1, 2, 3].map((level) => ({ id: String(level), level, en: `I will send the report ${level}`, vi: `câu ${level}` }))
    const items = cardItems(cards, cards, () => 0.4)
    assert.deepEqual(items.map((x) => x.frame), ['choose', 'type-short', 'order', 'type-short'])
    for (const item of items) assert.ok(grade({ grade: 'rule', ...item }, solve(item)).every(Boolean))
})

test('the mix prefers types not played lately, and pasted mistakes are read', () => {
    const types = [1, 2, 3].map((n) => ({ n, group: 'g' + n }))
    assert.deepEqual(mixTypes(types, [{ type: 1, createdAt: 5 }], 2, () => 0.5).map((t) => t.n), [2, 3])
    assert.deepEqual(parseMistakes('- LOI: I goed => I went => quá khứ\nno mistake here'), [{ wrong: 'I goed', right: 'I went', vi: 'quá khứ' }])
    assert.equal(weekOf('2026-12-31'), 1)
    assert.equal(weekOf('2027-01-11'), 2)
})

test('every bank question makes a valid item and a month keeps its set', () => {
    const lessons = Object.keys(json('questions/index'))
    const bank = lessons.flatMap((n) => json(`questions/${n.padStart(2, '0')}`))
    for (const q of bank) assert.ok(Item.safeParse({ type: 'x', level: 1, ...bankItem(q), why: q.explanation || 'x' }).success, q.id)
    assert.deepEqual(take(bank, 5, seeded('2027-01')), take(bank, 5, seeded('2027-01')))
})
