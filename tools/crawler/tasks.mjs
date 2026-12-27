// Cào đề mẫu nói và viết của ETS. Chỉ trả về cho trình duyệt trên máy này, không ghi vào public/.
import { crc32, deflateSync } from 'node:zlib'
import { extractImages, extractText, getDocumentProxy } from 'unpdf'
import { download } from './exams.mjs'

const PDF = 'https://www.jp.ets.org/content/dam/ets-org/pdfs/toeic/toeic-speaking-writing-sample-tests.pdf'
/** Trang có hình và mô tả ngắn để Gemini biết trong hình có gì */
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
    const stored = (n) => ({ stored: `ets-sw:${n}`, scene: PICTURES[n] })
    const questions = (text, numbers, shared) => {
        const intro = between(text, /\(Narrator\):/, /Question \d+:/)
        return numbers.map((n, i) => [n, { ...shared, intro, text: between(text, new RegExp(`Question ${n}:`), i < numbers.length - 1 ? /Question \d+:/ : /Example 2:/) }])
    }
    const email = between(page(10), /Directions: Read the e-mail\./, /Directions: Respond/).replace(/ (?=(?:To|Subject|Sent): )/g, '\n').replace(/([AP]\.M\.) /, '$1\n\n')
    return [
        { id: 'ets-speaking', kind: 'speaking', name: 'Đề mẫu ETS, nói', items: Object.fromEntries([
            [1, { text: between(page(4), /read the text aloud\./, /Questions 3/) }],
            [3, stored(4)],
            ...questions(page(5), [5, 6, 7]),
            ...questions(page(6), [8, 9, 10], stored(6)),
            [11, { text: between(page(7), /\(Narrator\):/) }],
        ]) },
        { id: 'ets-writing', kind: 'writing', name: 'Đề mẫu ETS, viết', items: {
            1: { ...stored(9), words: between(page(9), /this part of the test\.(?=\s*\S+[^.]*$)/).split(', ') },
            6: { info: email, task: between(page(10), /Respond to the e-mail\./, /\(Type/) },
            8: { text: between(page(11), /\(Type your response here\.\)/) },
        } },
    ]
}

const chunk = (type, data) => {
    const b = Buffer.alloc(12 + data.length)
    b.writeUInt32BE(data.length)
    b.write(type, 4, 'latin1')
    data.copy(b, 8)
    b.writeUInt32BE(crc32(b.subarray(4, 8 + data.length)), 8 + data.length)
    return b
}
function toPng({ data, width, height }) {
    const channels = data.length / width / height
    const head = Buffer.alloc(13)
    head.writeUInt32BE(width)
    head.writeUInt32BE(height, 4)
    head[8] = 8
    head[9] = { 1: 0, 3: 2, 4: 6 }[channels]
    const row = width * channels
    const raw = Buffer.alloc((row + 1) * height)
    for (let y = 0; y < height; y++) raw.set(data.subarray(y * row, (y + 1) * row), y * (row + 1) + 1)
    return Buffer.concat([Buffer.from('\x89PNG\r\n\x1a\n', 'latin1'), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))])
}

export async function crawlTasks() {
    const pdf = await getDocumentProxy(new Uint8Array(await download(PDF, 'ets-sw-sample.pdf')))
    const sets = parseEtsTasks((await extractText(pdf, { mergePages: false })).text)
    const pictures = {}
    for (const n of Object.keys(PICTURES)) pictures[`ets-sw:${n}`] = toPng((await extractImages(pdf, +n))[0]).toString('base64')
    return { sets, pictures }
}
