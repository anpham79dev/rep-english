import type { Item } from '../contracts/item.ts'

/** Đưa câu về một dạng để so: hoa thường, dấu câu, dấu nháy cong, viết tắt đều không tính là sai. */
export const plain = (s: string) =>
    s
        .toLowerCase()
        .replace(/[’‘]/g, "'")
        .replace(/\bcan't\b/g, 'cannot')
        .replace(/\bwon't\b/g, 'will not')
        .replace(/n't\b/g, ' not')
        .replace(/\b(i)'m\b/g, '$1 am')
        .replace(/'re\b/g, ' are')
        .replace(/'ll\b/g, ' will')
        .replace(/'ve\b/g, ' have')
        .replace(/[^\p{L}\p{N}' ]+/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim()
/** Mọi cách viết đủ của một câu. He's là he is hoặc he has, I'd là I would hoặc I had. */
function readings(s: string): string[] {
    const short = /\b(?:(he|she|it|that|there|here|what|who|where|when|how|why)'s|(i|you|he|she|it|we|they|there|who)'d)\b/
    const text = plain(s).replace(/\blet's\b/g, 'let us')
    const m = short.exec(text)
    if (!m) return [text]
    // Trước been, got thì chỉ có thể là has.
    const full = m[2] ? ['would', 'had'] : /^ (been|got)\b/.test(text.slice(m.index + m[0].length)) ? ['has'] : ['is', 'has']
    return full.flatMap((x) => readings(text.replace(m[0], `${m[1] ?? m[2]} ${x}`)))
}
const same = (said: string, answers: string[]) => {
    const mine = new Set(readings(said))
    return answers.some((a) => readings(a).some((x) => mine.has(x)))
}
/** Từng chữ của bản gốc có mặt đúng thứ tự không. Sót hay thừa một chữ thì các chữ sau vẫn đúng. */
function kept(want: string[], said: string[]): boolean[] {
    const len = Array.from({ length: want.length + 1 }, () => new Array<number>(said.length + 1).fill(0))
    for (let i = want.length - 1; i >= 0; i--)
        for (let j = said.length - 1; j >= 0; j--)
            len[i]![j] = want[i] === said[j] ? len[i + 1]![j + 1]! + 1 : Math.max(len[i + 1]![j]!, len[i]![j + 1]!)
    let j = 0
    return want.map((x, i) => {
        while (j < said.length && said[j] !== x && len[i]![j + 1]! >= len[i + 1]![j]!) j++
        return said[j] === x && ++j > 0
    })
}

/** Chấm mọi bài máy tự chấm được. Trả về từng ý đúng hay sai. null là phải nhờ AI. */
export function grade(item: Item, reply: string[]): boolean[] | null {
    switch (item.frame) {
        case 'choose':
            return [
                reply.length === item.right.length &&
                    item.right.every((r) => reply.includes(String(r))),
            ]
        case 'type-short':
            return item.steps.map((s, i) => same(reply[i] ?? '', s.answers))
        case 'order':
            return [item.parts.every((p, i) => reply[i] === p)]
        case 'pair':
            return item.pairs.map(([, right], i) => reply[i] === right)
        case 'tap-text':
            return [
                reply.length === item.hits.length &&
                    item.hits.every((h) => reply.includes(String(h.word))),
            ]
        case 'fill-table':
            return item.blanks.map((b, i) => same(reply[i] ?? '', b.answers))
        case 'stage':
            return item.presses
                ? [
                      item.presses.flat().length > 0 &&
                          item.presses.every(
                              (step, i) =>
                                  step.includes(Number(reply[i])) && reply.indexOf(reply[i]!) === i,
                          ) &&
                          reply.length === item.presses.length,
                  ]
                : null
        case 'type-long': {
            const said = plain(reply[0] ?? ''),
                words = said ? said.split(' ') : []
            if (item.grade === 'compare') {
                return kept(plain(item.source!).split(' '), words)
            }
            if (item.maxWords && words.length > item.maxWords) return [false]
            if (item.banned?.some((b) => words.includes(plain(b)))) return [false]
            if (item.grade === 'rule') return [words.length > 0]
            return item.answers && same(said, item.answers) ? [true] : null
        }
        default:
            return null
    }
}
