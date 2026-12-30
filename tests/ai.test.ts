import test from 'node:test'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import * as z from 'zod'
import { makeAsk, type Task } from '../src/ai/ask.ts'
import { makeGemini } from '../src/ai/gemini.ts'
import { Item } from '../src/contracts/item.ts'
import { grade, plain } from '../src/core/grade.ts'
import { check } from '../tools/check-imports.ts'
import { quotaDay } from '../src/core/quota.ts'

const task: Task<string[]> = {
    id: 'fix',
    version: 1,
    keep: true,
    prompt: (x) => 'P ' + x,
    parse: (t) => (t.includes('=>') ? t.split('\n') : null),
}
const setup = (replies: (string | Error)[], quota = { perMinute: 99, perDay: 99, keep: 10 }) => {
    const box = new Map<string, unknown>(),
        calls: string[] = [],
        u = { day: '', count: 0, recent: [] as number[] }
    let now = Date.parse('2027-01-04T20:00+07:00')
    const ask = (model = 'm') =>
        makeAsk({
            model,
            quota,
            now: () => now,
            used: {
                get: async () => u,
                add: async (at) => {
                    u.count = u.day === quotaDay(at) ? u.count + 1 : 1
                    u.day = quotaDay(at)
                    u.recent.push(at)
                },
            },
            cache: { get: async (k) => box.get(k), set: async (k, v) => void box.set(k, v) },
            call: async (p) => {
                calls.push(p)
                await new Promise((r) => setTimeout(r, 5))
                const x = replies.shift() ?? 'a => b'
                if (x instanceof Error) throw x
                return x
            },
        })
    return { ask, calls, u, tick: (ms: number) => (now += ms) }
}
test('cache: hỏi lại không gọi lại, hai nơi hỏi cùng lúc chỉ gọi một lần, đổi lời dặn hay đổi model thì gọi mới', async () => {
    const s = setup([]),
        ask = s.ask()
    await Promise.all([ask(task, 'He work'), ask(task, ' He  work ')])
    await ask(task, 'He work')
    assert.equal(s.calls.length, 1)
    await ask({ ...task, version: 2 }, 'He work')
    await s.ask('m2')(task, 'He work')
    assert.equal(s.calls.length, 3)
})
test('AI trả sai hình dạng thì hỏi lại đúng một lần, sai nữa thì dừng và không cất', async () => {
    const s = setup(['xin lỗi', 'a => b'])
    assert.deepEqual(await s.ask()(task, 'x'), ['a => b'])
    assert.equal(s.calls.length, 2)
    const t = setup(['hỏng', 'hỏng', 'a => b'])
    await assert.rejects(t.ask()(task, 'x'), { message: /sai hình dạng/ })
    assert.deepEqual(await t.ask()(task, 'x'), ['a => b'])
})
test('gần hết hạn mức thì việc nền đợi, việc của bạn vẫn chạy', async () => {
    const s = setup([], { perMinute: 99, perDay: 12, keep: 10 }),
        ask = s.ask()
    for (const x of ['1', '2']) await ask(task, x, { live: false })
    await assert.rejects(
        ask(task, '3', { live: false }),
        (e: any) => new Date(e.at).toISOString() === '2027-01-05T08:00:00.000Z',
    )
    await ask(task, '3')
})
test('lỗi Gemini: quá nhịp phút thì đợi, hết ngày thì đợi tới giờ mở lại, sai khoá thì dừng', async () => {
    const now = () => Date.parse('2027-01-04T20:00+07:00')
    const reply = (status: number, body: unknown) =>
        (async () => new Response(JSON.stringify(body), { status })) as typeof fetch
    const call = (status: number, body: unknown) =>
        makeGemini('m', async () => 'k', now, reply(status, body))('hi')
    assert.equal(
        await call(200, { candidates: [{ content: { parts: [{ text: 'a' }, { text: 'b' }] } }] }),
        'ab',
    )
    await assert.rejects(
        call(429, {
            error: { details: [{ quotaId: 'GenerateRequestsPerMinute' }, { retryDelay: '34s' }] },
        }),
        (e: any) => e.at === now() + 34e3,
    )
    await assert.rejects(
        call(429, {
            error: {
                details: [
                    { quotaId: 'GenerateRequestsPerDayPerProjectPerModel-FreeTier' },
                    { retryDelay: '5s' },
                ],
            },
        }),
        (e: any) => new Date(e.at).toISOString() === '2027-01-05T08:00:00.000Z',
    )
    await assert.rejects(call(503, {}), { name: 'Error', message: /đang bận/ })
    await assert.rejects(call(400, {}), { message: /từ chối, mã 400/ })
})
const b = { id: 'x', point: 'p', level: 2, type: 't' }
const samples: [unknown, string[], boolean[] | null][] = [
    [
        {
            ...b,
            frame: 'type-short',
            grade: 'match',
            seconds: 60,
            start: 'Sam drives the truck.',
            steps: [
                { ask: 'Hôm qua', answers: ['Sam drove the truck.'] },
                { ask: 'Phủ định', answers: ["Sam didn't drive the truck."] },
            ],
        },
        ['sam drove the truck', 'Sam did not drive the truck.'],
        [true, true],
    ],
    [
        {
            ...b,
            frame: 'choose',
            grade: 'match',
            ask: 'Ai đã bỏ thuốc?',
            options: ['I stopped to smoke.', 'I stopped smoking.'],
            right: [1],
        },
        ['1'],
        [true],
    ],
    [
        { ...b, frame: 'order', grade: 'match', ask: 'Xếp', parts: ['the', 'order', 'has'] },
        ['order', 'the', 'has'],
        [false],
    ],
    [
        {
            ...b,
            frame: 'pair',
            grade: 'match',
            ask: 'Nối',
            pairs: [
                ['meet', 'a deadline'],
                ['place', 'an order'],
            ],
        },
        ['a deadline', 'an order'],
        [true, true],
    ],
    [
        {
            ...b,
            frame: 'tap-text',
            grade: 'match',
            ask: 'Chạm chữ sai',
            text: 'He drive fast',
            hits: [{ word: 1, answers: ['drove'] }],
        },
        ['1', '2'],
        [false],
    ],
    [
        {
            ...b,
            frame: 'fill-table',
            grade: 'match',
            ask: 'Sửa lịch',
            head: ['Việc', 'Giờ'],
            rows: [['Demo', '2']],
            blanks: [{ row: 0, col: 1, answers: ['3', '3:00'] }],
        },
        ['3:00'],
        [true],
    ],
    [
        {
            ...b,
            frame: 'stage',
            grade: 'match',
            ask: 'Press...',
            boxes: [{ kind: 'button', text: 'green' }],
            presses: [[1, 3], [1, 3], [2]],
        },
        ['3', '1', '2'],
        [true],
    ],
    [
        {
            ...b,
            frame: 'stage',
            grade: 'match',
            ask: 'Press...',
            boxes: [{ kind: 'button', text: 'green' }],
            presses: [[1, 3], [1, 3], [2]],
        },
        ['3', '3', '2'],
        [false],
    ],
    [
        {
            ...b,
            frame: 'type-long',
            grade: 'rule',
            ask: 'Tối đa 8 từ, cấm is',
            maxWords: 8,
            banned: ['is'],
        },
        ['The food is good.'],
        [false],
    ],
    [
        { ...b, frame: 'type-long', grade: 'compare', ask: 'Viết lại', source: 'I can hold two.' },
        ['I can keep two'],
        [true, true, false, true],
    ],
    [
        { ...b, frame: 'type-long', grade: 'ai', ask: 'What did you do yesterday?' },
        ['I slept.'],
        null,
    ],
    [
        {
            ...b,
            frame: 'speak',
            grade: 'outcome',
            scene: 'taboo',
            goal: 'database',
            banned: ['data', 'SQL'],
            turns: 8,
        },
        [],
        null,
    ],
    [
        {
            ...b,
            frame: 'chat',
            grade: 'outcome',
            scene: 'Mrs. Hale',
            goal: '3 ngày',
            secret: '4',
            turns: 6,
        },
        [],
        null,
    ],
]
test('mười khung: mẫu nào cũng qua khuôn, máy chấm đúng', () => {
    for (const [raw, reply, want] of samples) assert.deepEqual(grade(Item.parse(raw), reply), want)
    assert.equal(new Set(samples.map(([s]) => (s as any).frame)).size, 10)
    assert.equal(
        Item.safeParse({
            ...b,
            frame: 'choose',
            grade: 'match',
            ask: 'x',
            options: ['a'],
            right: [0],
        }).success,
        false,
    )
    assert.equal((z.toJSONSchema(Item) as any).oneOf.length, 10)
    assert.equal(plain('I’m sure he can’t.'), 'i am sure he cannot')
})
test('không file nào gọi sai tầng', () =>
    assert.deepEqual(check(fileURLToPath(new URL('../src', import.meta.url))), []))
test('viết tắt hay viết đủ đều đúng, nhưng sai chữ thì vẫn sai', () => {
    const one = (answer: string, said: string) =>
        grade(
            Item.parse({ ...b, frame: 'type-short', grade: 'match', steps: [{ ask: 'x', answers: [answer] }] }),
            [said],
        )![0]
    assert.equal(one('He is late.', "He's late"), true)
    assert.equal(one("She's worked here.", 'She has worked here'), true)
    assert.equal(one("I'd go.", 'I would go'), true)
    assert.equal(one("Let's go.", 'Let us go'), true)
    assert.equal(one("He's been here.", 'He is been here'), false)
    assert.equal(one("Sam's truck is late.", 'Sam is truck is late'), false)
})
test('so bản gốc: sót hay thừa một chữ thì chỉ sai đúng chữ đó', () => {
    const source = 'I can hold two for you'
    const wrong = (said: string) =>
        grade(Item.parse({ ...b, frame: 'type-long', grade: 'compare', ask: 'x', source }), [said])!
            .flatMap((ok, i) => (ok ? [] : [source.split(' ')[i]]))
    assert.deepEqual(wrong(source), [])
    assert.deepEqual(wrong('can hold two for you'), ['I'])
    assert.deepEqual(wrong('I can really hold two for you'), [])
    assert.deepEqual(wrong('I can hold two you'), ['for'])
    assert.deepEqual(wrong(''), source.split(' '))
})
test('gửi tiếng: kèm đúng file, tiếng khác nhau thì không dùng chung kết quả', async () => {
    let body: any
    const send = (async (_: string, init: RequestInit) => {
        body = JSON.parse(String(init.body))
        return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'a => b' }] } }] }))
    }) as typeof fetch
    const wav = (x: string) => new Blob([x], { type: 'audio/wav' })
    await makeGemini('m', async () => 'k', Date.now, send)('hi', undefined, wav('tiếng'))
    assert.deepEqual(body.contents[0].parts[1].inlineData, {
        mimeType: 'audio/wav',
        data: Buffer.from('tiếng').toString('base64'),
    })
    const s = setup([]),
        ask = s.ask()
    await ask(task, 'x', { audio: wav('1') })
    await ask(task, 'x', { audio: wav('2') })
    await ask(task, 'x', { audio: wav('1') })
    assert.equal(s.calls.length, 2)
})
