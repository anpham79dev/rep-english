import test from 'node:test'
import assert from 'node:assert/strict'
import { errorLog, makeDrill, parseHeard, wrongWords } from '../src/lib/errorlog.js'
import { grade } from '../src/core/grade.ts'

const data = {
    questions: [{ id: 'q', lesson: 2, history: { '2027-01-04': [3, 1] } }],
    takes: [{ topicId: 2, date: '2027-01-05', mistakes: [{ wrong: 'He go to work', right: 'He goes to work', vi: 'thêm es' }] }],
    tests: [],
    tasks: [],
    drills: [],
}

test('error log: quiz and speaking mistakes of one point share a row', () => {
    const [row, ...rest] = errorLog(data)
    assert.equal(rest.length, 0)
    assert.deepEqual([row.point, row.seen, row.wrong, row.mistakes.length], ['grammar:2', 4, 3, 1])
})

test('error log: all four frames accept the right answer', () => {
    assert.deepEqual(wrongWords('He go to work', 'He goes to work'), [1])
    const rows = [{ point: 'grammar:2', mistakes: Array(4).fill(data.takes[0].mistakes[0]) }]
    const items = makeDrill(rows, () => 0.3)
    assert.deepEqual(items.map((x) => x.frame), ['choose', 'tap-text', 'order', 'type-short'])
    const answers = [items[0].right.map(String), ['1'], items[2].parts, ['He goes to work.']]
    items.forEach((item, i) => assert.deepEqual(grade(item, answers[i]), [true], item.frame))
})

test('listening: one phrase per line, meaning optional', () => {
    assert.deepEqual(parseHeard('on behalf of = thay mặt\n\nrun late').map((x) => [x.en, x.vi.slice(0, 8)]), [['on behalf of', 'thay mặt'], ['run late', 'Cụm nghe']])
})
