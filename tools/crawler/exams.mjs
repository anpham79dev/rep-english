// Cào đề luyện thi. Kết quả chỉ trả về cho trình duyệt trên máy này, không ghi vào public/ vì các nguồn này không cho đăng lại.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { load } from 'cheerio'
import { fullTests } from './full-tests.mjs'
import { extraPapers } from './papers.mjs'
import { extractText, getDocumentProxy } from 'unpdf'
import { resolve } from './shared.mjs'

const ETS_PDF = 'https://www.ets.org/content/dam/ets-org/pdfs/toeic/toeic-listening-reading-sample-test.pdf'
const PRACTICE = 'https://www.learnenglishfeelgood.com/exam-prep/'
/** Câu đầu của mỗi Part trong đề 200 câu */
const FIRST_NUMBER = { 3: 32, 4: 71, 5: 101, 6: 131, 7: 147 }
const UA = 'englishgym/1.0 (personal study)'
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

/** File có rồi thì không tải lại. Mỗi lần tải cách nhau 2 giây. */
export async function download(url, name) {
    const file = resolve('raw/exam-' + name)
    if (existsSync(file)) return readFileSync(file)
    const r = await fetch(url, { headers: { 'User-Agent': UA } })
    if (!r.ok) throw new Error(`Không tải được ${url}, lỗi ${r.status}`)
    const data = Buffer.from(await r.arrayBuffer())
    mkdirSync(resolve('raw/'), { recursive: true })
    writeFileSync(file, data)
    await wait(2000)
    return data
}

/** Bảng đáp án cuối đề mẫu: "1 A 101 D" */
export function parseEtsKey(text) {
    const table = text.slice(text.lastIndexOf('Correct Answers'))
    return Object.fromEntries([...table.matchAll(/\b(\d{1,3})\s+([A-D])\b/g)].map((m) => [m[1], m[2]]))
}

/** Lời thoại phần nghe, chia theo nhóm câu. Giọng ghi như trong đề: M-Cn, W-Br, N là người dẫn. */
export function parseEtsScript(text) {
    const start = text.indexOf('SCRIPT FOR THE LISTENING')
    const body = text.slice(start, text.indexOf('This is the end of the Listening test', start))
    const groups = []
    let group = null
    let line = null
    const say = (voice, words) => group?.lines.push((line = { voice, text: words }))
    for (const raw of body.split('\n')) {
        const s = raw.replace(/\[\d+ seconds\]/g, '').replace(/\/\//g, '').replace(/\s+/g, ' ').trim()
        if (!s || /Sample Form Script|^-\d+-$/.test(s)) continue
        let m
        if ((m = s.match(/^\(N ?\) Questions (\d+) through (\d+)/))) {
            groups.push((group = { from: +m[1], to: +m[2], lines: [] }))
            say('N', s.replace(/^\(N ?\) /, ''))
        } else if (/^\(N ?\)/.test(s)) line = group = null
        else if ((m = s.match(/^(\d+)\. (.*)/))) {
            if (!group || +m[1] > group.to) groups.push((group = { from: +m[1], to: +m[1], lines: [] }))
            const [, voice, words] = m[2].match(/^\(([A-Z](?:-\w\w)?)\) ?(.*)/) ?? [, 'N', m[2]]
            say('N', `Number ${m[1]}.`)
            say(voice, words)
        } else if ((m = s.match(/^\(([MW]-\w\w)\) ?(.*)/))) say(m[1], m[2])
        else if (/^\([A-D]\) /.test(s) && line) say(line.voice, s)
        else if (line) line.text += ' ' + s
    }
    return groups
}

/** Trang trắc nghiệm của Learn English Feel Good */
export function parsePracticePage(html, part) {
    const $ = load(html)
    const clean = (e) => $(e).text().replace(/\s+/g, ' ').trim()
    const passage = part === 5 ? '' : $('#toeic-exercise').prevAll().addBack().prev().find('p').addBack('p').toArray().map((e) => $(e).html().replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '')).map((s) => load(s).text().trim()).filter(Boolean)
    const items = {}
    const key = {}
    $('.question-card').each((i, card) => {
        const n = FIRST_NUMBER[part] + i
        $(card).find('.question-number').remove()
        const options = $(card).find('.choice-options label span').toArray().map((e) => clean(e).replace(/^[A-D]\.\s*/, ''))
        if (options.length < 3) return
        key[n] = $(card).attr('data-correct')
        items[n] = { text: clean($(card).find('.question-text')), options, explanation: $(card).find('.feedback').attr('data-explanation') ?? '' }
    })
    return { passage, items, key }
}

/** Câu nào nằm ở trang PDF nào, tính trang đầu tiên có câu đó */
export function findPages(pages, numbers) {
    const found = numbers.map((n) => [n, pages.findIndex((text) => new RegExp(`^\\s*${n}\\.\\s`, 'm').test(text)) + 1])
    return Object.fromEntries(found.filter(([, page]) => page))
}

// The printed sample has two columns. Read each question's rectangle separately
// so a line from the opposite column never becomes part of an answer.
async function printedItems(doc, key, pages) {
    const items = {}
    for (let page = 1; page <= doc.numPages; page++) {
        const sheet = await doc.getPage(page)
        const words = (await sheet.getTextContent()).items.filter((w) => w.str?.trim())
        const middle = sheet.view[2] / 2
        for (const right of [false, true]) {
            const column = words.filter((w) => (w.transform[4] >= middle) === right && w.transform[5] > 45)
            const starts = column.filter((w) => /^\d+\.$/.test(w.str.trim()) && Math.abs(w.transform[4] - (right ? middle + 11 : 45)) < 10)
                .sort((a, b) => b.transform[5] - a.transform[5])
            for (const [i, start] of starts.entries()) {
                const n = parseInt(start.str)
                if (n < 32 || !key[n] || items[n]) continue
                const bottom = starts[i + 1]?.transform[5] ?? 45
                const body = column.filter((w) => w !== start && w.transform[5] <= start.transform[5] + 1 && w.transform[5] > bottom + 1)
                    .sort((a, b) => Math.abs(b.transform[5] - a.transform[5]) < 1 ? a.transform[4] - b.transform[4] : b.transform[5] - a.transform[5])
                    .map((w) => w.str.trim()).join(' ').split(/Unauthorized copying|GO ON TO THE NEXT PAGE|This is the end of the Listening test|Stop! This is the end of the test/i)[0]
                const fields = body.split(/\(([A-D])\)\s*/g)
                if (fields.length !== 9 || fields.filter((_, j) => j % 2).join('') !== 'ABCD') continue
                items[n] = { text: fields[0].trim() || `Choose the answer for blank ${n}.`, options: [2, 4, 6, 8].map((j) => fields[j].trim()) }
                pages[n] = page
            }
        }
        if (page >= Math.max(...Object.values(pages))) break
    }
    return items
}

async function loungeExams() {
    const site = 'https://www.esl-lounge.com'
    const sets = new Map()
    for (const [part, word] of [[2, 'two'], [3, 'three'], [4, 'four'], [5, 'five'], [6, 'six'], [7, 'seven']]) {
        const skill = part < 5 ? 'listening' : 'reading'
        const index = await download(`${site}/student/toeic-${skill}-part-${word}.php`, `lounge-index-${part}.html`)
        const $index = load(index.toString('utf8'))
        const links = $index(`a[href*="-${skill}-part-${word}-"]`).map((_, a) => $index(a).attr('href')).get()
        if (!links.length) throw new Error(`Thiếu danh sách bài ESL Lounge Part ${part}`)
        for (const href of new Set(links)) {
            const exercise = Number(href.match(/-(\d+)\.php$/)?.[1])
            if (!exercise) continue
            const source = new URL(href, site).href
            const html = (await download(source, `lounge-${part}-${exercise}.html`)).toString('utf8')
            const $ = load(html)
            const test = sets.get(exercise) ?? { id: `esl-lounge-reading-${exercise}`, name: `ESL Lounge · Bài luyện TOEIC ${exercise}`, catalogVersion: 4, sources: {}, key: {}, items: {}, script: [] }
            test.sources[part] = source
            const keys = new Map([...html.matchAll(/if\s*\(A(\d+)\.toLowerCase\(\)\s*===?\s*["']([a-d])["']\)/gi)].map((m) => [Number(m[1]) + 1, m[2].toUpperCase()]))
            const explanations = new Map([...html.matchAll(/Question (\d+)<\/span>.*?Actual Answer was: Option ([A-D])\. (.*?)<\/span>/g)]
                .filter((m) => keys.get(+m[1]) === m[2]).map((m) => [+m[1], load(m[3]).text()]))
            if (part === 2) {
                test.script = []
                for (const box of $('.toeic-transcript-box')) {
                    const i = Number($(box).find('.toeic-transcript-header').text().match(/\d+/)?.[0])
                    const prompt = $(box).find('.toeic-transcript-question').text().trim()
                    const responses = $(box).find('p').last().clone()
                    responses.find('br').replaceWith('\n')
                    const choices = responses.text().trim().split(/\s*\([ABC]\)\s*/).slice(1)
                    if (!prompt || choices.length !== 3 || !keys.has(i)) throw new Error(`Lời thoại không khớp ở ${source}`)
                    const n = 6 + i
                    const lines = [{ voice: 'W-Am', text: prompt }, ...choices.map((c, j) => ({ voice: 'M-Am', text: 'ABC'[j] + '. ' + c.trim() }))]
                    test.script.push({ from: n, to: n, lines, explanation: explanations.get(i) })
                    test.key[n] = keys.get(i)
                }
                if (!test.script.length || test.script.length !== keys.size) throw new Error(`Thiếu lời thoại ở ${source}`)
                sets.set(exercise, test)
                continue
            }
            const form = $('#exercise-form')
            if (part < 5) {
                for (const box of $('.toeic-transcript-box')) {
                    const range = $(box).find('.toeic-transcript-header').text().match(/(\d+)\s*[-–]\s*(\d+)/)
                    if (!range) throw new Error(`Thiếu nhóm câu ở ${source}`)
                    const lines = $(box).find('p').not('.toeic-transcript-header').toArray().flatMap((p) => {
                        const label = $(p).find('strong').first().text()
                        if (/Narrator/i.test(label)) return []
                        return [{ voice: /woman/i.test(label) ? 'W-Am' : 'M-Am', text: $(p).text().slice(label.length).trim() }]
                    })
                    const offset = FIRST_NUMBER[part] - 1
                    test.script.push({ from: offset + Number(range[1]), to: offset + Number(range[2]), lines })
                }
            }
            const groups = new Set(form.find('input[type=radio]').map((_, input) => $(input).attr('name')).get())
            if (!groups.size || groups.size !== keys.size) throw new Error(`Đáp án không khớp ở ${source}`)
            let lastPassage
            for (const group of groups) {
                const i = Number(group.replace(/^R/, ''))
                const n = FIRST_NUMBER[part] + i - 1
                const inputs = form.find(`input[name="${group}"]`)
                const first = inputs.first().closest('p')
                const text = first.prev('p').text().trim().replace(/^\d+\.\s*/, '')
                const options = inputs.map((_, el) => $(el).closest('p').text().trim()).get()
                if (!text || inputs.map((_, el) => $(el).val()).get().join('') !== 'ABCD' || options.some((s) => !s) || !keys.has(i) || test.items[n]) throw new Error(`Câu lỗi ${i} ở ${source}`)
                const item = { text, options, explanation: explanations.get(i) }
                if (part < 5 && /graphic/i.test(text)) {
                    const table = first.prevUntil('hr').filter('table').first()
                    if (table.length) {
                        item.passage = table.find('tr').toArray().map((r) => $(r).find('td, th').toArray().map((c) => $(c).text().trim()).join(' | ')).join('\n')
                    } else {
                        const plan = first.prevUntil('hr').filter('div:has(h4)').first().clone()
                        plan.find('br').replaceWith(' ')
                        item.passage = plan.text().split('\n').map((s) => s.trim()).filter(Boolean).join('\n')
                    }
                    if (!item.passage) throw new Error(`Thiếu sơ đồ ở ${source}`)
                }
                if (part > 5) {
                    const passage = first.prevAll('.toeic-text-container').first()
                    if (!passage.length) throw new Error(`Thiếu bài đọc ở ${source}`)
                    if (passage[0] !== lastPassage) {
                        const documents = first.prevUntil('p:has(input)').filter('.toeic-text-container').get().reverse()
                        const copy = $(documents).clone()
                        copy.find('br').replaceWith('\n')
                        copy.find('td, th').append(' | ')
                        item.passage = copy.toArray().map((el) => $(el).text().trim()).join('\n').split('\n').map((line) => line.trim()).filter(Boolean).join('\n')
                        if (!item.passage) throw new Error(`Thiếu văn bản câu ${i} ở ${source}`)
                        lastPassage = passage[0]
                    }
                }
                test.key[n] = keys.get(i)
                test.items[n] = item
            }
            sets.set(exercise, test)
        }
    }
    return [...sets.values()].map((test) => ({ test }))
}

export async function crawlExams() {
    const pdf = await download(ETS_PDF, 'ets-sample.pdf')
    const doc = await getDocumentProxy(new Uint8Array(pdf))
    const pages = (await extractText(doc, { mergePages: false })).text
    const text = pages.join('\n')
    const key = parseEtsKey(text)
    const ets = { id: 'ets-sample', name: 'Đề mẫu chính thức của ETS', source: ETS_PDF, key, script: parseEtsScript(text), pages: findPages(pages, Object.keys(key)) }
    ets.items = await printedItems(doc, key, ets.pages)
    const practice = { id: 'lefg', name: 'Bài luyện đọc, Learn English Feel Good', source: PRACTICE + 'toeic-practice.html', key: {}, items: {}, passages: {} }
    for (const [part, name] of [[5, 'part-5-incomplete-sentences'], [6, 'part-6-text-completion'], [7, 'part-7-reading-comprehension']]) {
        const html = (await download(`${PRACTICE}toeic-reading-${name}.html`, `lefg-${part}.html`)).toString('utf8')
        const page = parsePracticePage(html, part)
        Object.assign(practice.key, page.key)
        Object.assign(practice.items, page.items)
        if (page.passage) practice.passages[part] = page.passage
    }
    const exercises = await loungeExams()
    const full = await fullTests(exercises.map(({ test }) => test), download)
    return [{ test: ets, pdf: pdf.toString('base64') }, { test: practice }, ...exercises, ...full, ...await extraPapers()]
}
