// Cào đề mẫu nói và viết của ETS. Chỉ trả về cho trình duyệt trên máy này, không ghi vào public/.
import { extractText, getDocumentProxy } from 'unpdf'
import { download } from './exams.mjs'

const PDF = 'https://www.jp.ets.org/content/dam/ets-org/pdfs/toeic/toeic-speaking-writing-sample-tests.pdf'
/** Trang có hình. Web không hiện hình nên bỏ các câu có scene. */
const PICTURES = {
    4: 'people choosing fruit at an outdoor market stall, bananas hanging above them',
    6: 'a schedule of a one-day conference with prices, which I cannot paste here, so do not judge the facts',
    9: 'cars parked in a line outside an airport terminal, a few people standing on the sidewalk',
}

const flat = (s) => s.replace(/\s+/g, ' ').replace(/(\w)- (\w)/g, '$1$2').trim()
const between = (text, from, to) => {
    const start = text.search(from)
    if (start < 0) throw new Error('đề mẫu của ETS đã đổi cách trình bày.')
    const rest = text.slice(start).replace(from, '')
    const end = to ? rest.search(to) : -1
    return flat(end < 0 ? rest : rest.slice(0, end))
}
/** Mỗi dạng câu trong đề mẫu chỉ có một ví dụ. */
export function parseEtsTasks(pages) {
    const page = (n) => pages[n - 1]
    const pictured = (n) => ({ scene: PICTURES[n] })
    const questions = (text, numbers, shared) => {
        const intro = between(text, /\(Narrator\):/, /Question \d+:/)
        return numbers.map((n, i) => [n, { ...shared, intro, text: between(text, new RegExp(`Question ${n}:`), i < numbers.length - 1 ? /Question \d+:/ : /Example 2:/) }])
    }
    const email = between(page(10), /Directions: Read the e-mail\./, /Directions: Respond/).replace(/ (?=(?:To|Subject|Sent): )/g, '\n').replace(/([AP]\.M\.) /, '$1\n\n')
    return [
        { id: 'ets-speaking', kind: 'speaking', name: 'Đề mẫu ETS, nói', items: Object.fromEntries([
            [1, { text: between(page(4), /read the text aloud\./, /Questions 3/) }],
            [3, pictured(4)],
            ...questions(page(5), [5, 6, 7]),
            ...questions(page(6), [8, 9, 10], pictured(6)),
            [11, { text: between(page(7), /\(Narrator\):/) }],
        ]) },
        { id: 'ets-writing', kind: 'writing', name: 'Đề mẫu ETS, viết', items: {
            1: { ...pictured(9), words: between(page(9), /this part of the test\.(?=\s*\S+[^.]*$)/).split(', ') },
            6: { info: email, task: between(page(10), /Respond to the e-mail\./, /\(Type/) },
            8: { text: between(page(11), /\(Type your response here\.\)/) },
        } },
    ]
}

export async function crawlTasks() {
    const pdf = await getDocumentProxy(new Uint8Array(await download(PDF, 'ets-sw-sample.pdf')))
    return { sets: parseEtsTasks((await extractText(pdf, { mergePages: false })).text) }
}
