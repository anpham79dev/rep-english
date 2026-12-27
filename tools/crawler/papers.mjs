import { load } from 'cheerio'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve } from './shared.mjs'
import { setTimeout as delay } from 'node:timers/promises'

export const editions = [
    'very-easy-toeic-2-lr-practice-test',
    ...Array.from({ length: 10 }, (_, i) => 'new-economy-toeic-lr-test-' + (i + 1)),
    ...[[2026, 10], [2025, 1], [2024, 10], [2023, 10], [2022, 10], [2021, 5],
        [2020, 10], [2019, 10], [2018, 5], [2017, 5], [2016, 5]]
        .flatMap(([year, count]) => Array.from({ length: count }, (_, i) => `ets-toeic-${year}-lr-test-${i + 1}`)),
]

async function cached(name, url, options) {
    const file = resolve('raw/exam-' + name)
    if (existsSync(file)) return readFileSync(file)
    await delay(700)
    const response = await fetch(url, { ...options, signal: AbortSignal.timeout(30000) })
    if (!response.ok) throw new Error(url + ' HTTP ' + response.status)
    const bytes = Buffer.from(await response.arrayBuffer())
    if (options && !JSON.parse(bytes).success) throw new Error('Không có đáp án cho ' + name)
    if (name.endsWith('.html') && !bytes.includes('toeic-lr-question-item')) throw new Error('Thiếu câu hỏi ' + name)
    if (name.endsWith('.img') && !response.headers.get('content-type')?.startsWith('image/')) throw new Error('Thiếu hình ' + name)
    writeFileSync(file, bytes)
    return bytes
}

async function getPaper(slug) {
    const source = 'https://990english.com/toeic-lr-tests/' + slug + '/'
    const $ = load((await cached(slug + '.html', source)).toString())
    const form = $('.toeic-lr-test-form')
    const body = new URLSearchParams(form.find('input[type=hidden]').toArray().map((el) => [el.attribs.name, el.attribs.value]))
    const result = await cached(slug + '.json', 'https://990english.com/wp-admin/admin-ajax.php', { method: 'POST', body })
    const answers = JSON.parse(result).data.results
    return { $, source, answers }
}

async function imageFor(slug, n, url) {
    const bytes = await cached(slug + '-' + n + '.img', url)
    const type = { ffd8: 'jpeg', '8950': 'png', '5249': 'webp', '4749': 'gif' }[bytes.subarray(0, 2).toString('hex')]
    if (!type) throw new Error('Ảnh không đọc được ' + url)
    return 'data:image/' + type + ';base64,' + bytes.toString('base64')
}

function paragraphs($, elements) {
    return elements.toArray().map((el) => {
        const content = $(el).clone()
        content.find('br').replaceWith('\n')
        content.find('td, th').append(' | ')
        content.find('p, li, tr, div').append('\n')
        return content.text().split('\n').map((line) => line.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n')
    }).join('\n\n')
}

function parseLines(text, from) {
    return text.split('\n').filter(Boolean).map((line, i) => {
        const speaker = line.match(/^([MW](?:-[A-Za-z]{2})?\d?):\s*/)
        const role = speaker?.[1] ?? (from >= 7 && from <= 31 && i > 0 ? 'M' : 'W')
        return { voice: role.includes('-') ? role : role[0] + '-Am', text: line.slice(speaker?.[0].length ?? 0) }
    })
}

async function parsePaper(slug) {
    const { $, source, answers } = await getPaper(slug)
    const name = $('title').text().split(' (')[0].trim()
    const test = { id: '990-' + slug, name, source, format: 'toeic-lr', key: {}, items: {}, script: [] }
    // Đề 2016 Test 5 trên web chỉ có đến câu 195.
    const totalQuestions = Number($('.toeic-lr-runner').attr('data-total'))
    const shortened = slug === 'ets-toeic-2016-lr-test-5' && totalQuestions === 195
    if (shortened) test.name += ' · 195 câu'
    else if (totalQuestions !== 200) throw new Error(slug + ' thiếu câu')
    const evidence = {}
    for (const row of answers) {
        const n = row.question_number
        const allowed = n >= 7 && n <= 31 ? 'ABC' : 'ABCD'
        if (row.correct_answer?.length !== 1 || !allowed.includes(row.correct_answer)) throw new Error(slug + ' thiếu đáp án ' + n)
        test.key[n] = row.correct_answer
        evidence[n] = row.explanation?.trim()
    }
    let next = 1
    for (const section of $('.toeic-lr-screen').toArray()) {
        const panel = $(section)
        const questions = panel.find('.toeic-lr-question-item').toArray()
        const from = next
        const to = from + questions.length - 1
        const src = panel.find('img').first().attr('src')
        const photo = src ? await imageFor(slug, from, src) : undefined
        const passage = paragraphs($, panel.find('.toeic-lr-passage-content'))
        if (from <= 100) {
            const lines = parseLines(paragraphs($, panel.find('.toeic-lr-transcript-content')), from)
            if (!lines.length || (from <= 6 && !photo) || (from <= 31 && lines.length < 4)) throw new Error(slug + ' thiếu dữ liệu nghe ' + from)
            test.script.push({ from, to, lines, photo, explanation: from <= 31 ? evidence[from] : undefined })
        }
        for (const question of questions) {
            const n = Number(question.attribs['data-q-number'])
            if (n !== next || !test.key[n]) throw new Error(slug + ' sai số câu ' + n)
            next++
            if (n < 32) continue
            const options = $(question).find('.toeic-lr-option-text').toArray().map((el) => $(el).text().trim())
            const gap = n >= 131 && n <= 146
            const text = gap ? 'Gap ' + n : $(question).find('.toeic-lr-question-text').text().trim()
            if (!text || options.length !== 4 || options.some((s) => !s)) throw new Error(slug + ' thiếu lựa chọn ' + n)
            if (n >= 131 && !passage && !photo) throw new Error(slug + ' thiếu bài đọc ' + n)
            test.items[n] = { text, options, explanation: evidence[n] }
            if (from === n && passage) test.items[n].passage = passage
            if (from === n && photo && n > 100) test.items[n].photo = photo
        }
    }
    if (next !== totalQuestions + 1 || test.script.length !== 54 || Object.keys(test.key).length !== totalQuestions) throw new Error(slug + ' thiếu câu')
    const wordCount = (selector) => ($(selector).text().match(/[a-z]+/gi) ?? []).length
    test.readingWords = wordCount('.toeic-lr-passage-content')
    test.listeningWords = wordCount('.toeic-lr-transcript-content')
    const total = test.readingWords + test.listeningWords
    test.level = total < 5500 ? 'Cơ bản' : total < 7000 ? 'Trung bình' : 'Nâng cao'
    return test
}

export async function extraPapers() {
    const papers = []
    for (const slug of editions) papers.push(await parsePaper(slug))
    return papers.map((test) => ({ test }))
}
