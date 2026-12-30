// Một bài của 100 dạng. Xưởng dùng để kiểm và để bắt AI trả về đúng hình dạng. Web chỉ lấy phần kiểu, nên không nặng thêm.
import * as z from 'zod'

const text = z.string().min(1)
const answers = z.array(text).min(1)
const base = {
    id: text,
    type: text, // tên dạng: 'chain-transform'
    point: text, // điểm yếu bài này luyện
    level: z.int().min(1).max(5),
    grade: z.enum(['match', 'rule', 'compare', 'ai', 'outcome']),
    topic: text.optional(),
    seconds: z.int().positive().optional(),
    why: text.optional(),
}
const talk = {
    scene: text,
    goal: text,
    secret: text.optional(),
    banned: answers.optional(),
    turns: z.int().positive(),
}

export const Item = z.discriminatedUnion('frame', [
    z.object({
        ...base,
        frame: z.literal('choose'),
        text: text.optional(),
        ask: text,
        options: answers.min(2),
        right: z.array(z.int()).min(1),
    }),
    z.object({
        ...base,
        frame: z.literal('type-short'),
        start: text.optional(),
        steps: z.array(z.object({ ask: text, answers })).min(1),
    }),
    z.object({
        ...base,
        frame: z.literal('type-long'),
        ask: text,
        source: text.optional(),
        answers: answers.optional(),
        maxWords: z.int().optional(),
        banned: answers.optional(),
    }),
    z.object({ ...base, frame: z.literal('order'), ask: text, parts: answers.min(2) }), // cất theo thứ tự đúng, màn hình tự xáo
    z.object({
        ...base,
        frame: z.literal('pair'),
        ask: text,
        pairs: z.array(z.tuple([text, text])).min(2),
    }),
    z.object({
        ...base,
        frame: z.literal('tap-text'),
        ask: text,
        text,
        hits: z.array(z.object({ word: z.int(), answers: answers.optional() })).min(1),
    }),
    z.object({
        ...base,
        frame: z.literal('fill-table'),
        ask: text,
        head: answers,
        rows: z.array(z.array(z.string())),
        blanks: z.array(z.object({ row: z.int(), col: z.int(), answers })).min(1),
    }),
    z.object({ ...base, frame: z.literal('chat'), ...talk }),
    z.object({ ...base, frame: z.literal('speak'), ...talk }),
    z.object({
        ...base,
        frame: z.literal('stage'),
        ask: text,
        boxes: z.array(z.object({ kind: text, text: z.string(), color: text.optional() })),
        presses: z.array(z.array(z.int())).optional(),
        target: text.optional(),
    }),
])
export type Item = z.infer<typeof Item>
