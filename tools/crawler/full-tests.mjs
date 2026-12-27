import { load } from 'cheerio'
import { extraReading } from './mock-reading.mjs'

async function photographs(test, number, download) {
    const source = 'https://www.esl-lounge.com/student/toeic-test-practice/toeic-00' + number + '-listening-part-one-' + number + '.php'
    test.sources.push(source)
    const html = (await download(source, 'lounge-1-' + number + '.html')).toString()
    const $ = load(html)
    const answers = new Map([...html.matchAll(/Question (\d+)<\/span>.*?Actual Answer was: Option ([A-D])\. (.*?)<\/span>/g)]
        .map((m) => [+m[1], { key: m[2], explanation: load(m[3]).text() }]))
    for (let n = 1; n <= 6; n++) {
        const url = new URL($('.large-image img').eq(n - 1).attr('src'), source)
        const data = await download(url, 'photo-' + number + '-' + n + '.jpg')
        const transcript = $('.toeic-transcript-box').eq(n - 1).find('p').last()
        transcript.find('br').replaceWith(' ')
        const lines = transcript.text().split(/(?=\([A-D]\))/).map((s) => s.trim()).filter(Boolean)
        if (data.readUInt16BE() !== 0xffd8 || lines.length !== 4 || !answers.has(n)) throw new Error('Lỗi ảnh hoặc lời thoại ' + url)
        test.key[n] = answers.get(n).key
        test.script.push({ from: n, to: n, explanation: answers.get(n).explanation, photo: 'data:image/jpeg;base64,' + data.toString('base64'), lines: lines.map((text) => ({ voice: 'W-Am', text })) })
    }
}

export async function fullTests(exercises, download) {
    const output = []
    for (let index = 0; index < 2; index++) {
        const number = index + 1
        const test = { id: 'gym-mock-' + number, name: 'TOEIC mô phỏng · Test ' + number, sources: [], items: {}, key: {}, script: [] }
        await photographs(test, number, download)
        let next = 7
        // Đánh số lại nhưng giữ nguyên từng nhóm hội thoại và bài đọc.
        function take(part, start, count, exercisesForPart = exercises) {
            const pool = exercisesForPart.flatMap((source) => Object.keys(source.key)
                .map(Number).filter((n) => n >= start && n < start + count).map((n) => ({ source, n })))
            const selected = pool.slice(index * count, (index + 1) * count)
            if (selected.length !== count) throw new Error('Thiếu câu Part ' + part)
            for (const { source, n } of selected) {
                const offset = next - n
                const url = source.sources[part]
                if (!test.sources.includes(url)) test.sources.push(url)
                const group = source.script.find((g) => g.from === n)
                if (group) test.script.push({ ...group, from: next, to: group.to + offset })
                if (source.items[n]) {
                    const item = { ...source.items[n] }
                    if (part === 6) {
                        item.text = 'Gap ' + next
                        if (item.passage) item.passage = item.passage.replace(/\[(\d+)\]/g, (_, gap) => '[' + (130 + Number(gap) + offset) + ']')
                    }
                    test.items[next] = item
                }
                test.key[next++] = source.key[n]
            }
        }
        function addReading([passage, ...questions]) {
            for (const [text, answer, options, explanation] of questions) {
                test.items[next] = { text, options, explanation, passage }
                test.key[next++] = answer
                passage = undefined
            }
        }
        take(2, 7, 25)
        take(3, 32, 39)
        take(4, 71, 30)
        take(5, 101, 30)
        take(6, 131, 16)
        take(7, 147, 24, exercises.slice(0, 4))
        addReading(extraReading[index][0])
        // Mười câu cuối của bài 5 đến 8 là bài đọc đôi.
        take(7, 149, 20, exercises.slice(4, 8))
        addReading(extraReading[index][1])
        if (next !== 201 || test.script.reduce((sum, g) => sum + g.to - g.from + 1, 0) !== 100) throw new Error('Đề mô phỏng thiếu câu')
        output.push({ test })
    }
    return output
}
