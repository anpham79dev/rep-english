// Error log and drills, derived from the stored records
import { examAnswers } from './core.js'
import { replay, level } from '../core/levels.ts'
import { plain } from '../core/grade.ts'

function events({ questions, takes, tests, tasks, drills, plays }) {
    const all = []
    const add = (date, point, via, ok, mistake) => all.push({ kind: 'answer', day: date, point, via, ok, mistake })
    for (const q of questions.filter((x) => !x.discarded))
        for (const [date, [total, right]] of Object.entries(q.history ?? {}))
            for (let i = 0; i < total; i++) add(date, `grammar:${q.lesson}`, 'read', i < total - right ? 0 : 1)
    for (const x of examAnswers(tests.filter((t) => !t.discarded))) add(x.date, `part:${x.part}`, 'read', x.right ? 1 : 0)
    for (const t of takes.filter((x) => !x.discarded)) for (const m of t.mistakes ?? []) add(t.date, `grammar:${t.topicId}`, 'say', 0, m)
    for (const t of tasks.filter((x) => !x.discarded)) for (const m of t.review?.mistakes ?? []) add(t.date, t.kind, t.kind === 'writing' ? 'write' : 'say', 0, m)
    for (const p of plays ?? []) for (const m of p.mistakes ?? []) add(p.date, 'speaking', 'say', 0, m)
    for (const d of drills) add(d.date, d.point, d.via, d.ok)
    // levels.ts orders by id
    return all.sort((a, b) => a.day.localeCompare(b.day)).map((e, i) => ({ ...e, id: String(i).padStart(8, '0') }))
}

/** One row per weak point that has been wrong at least once, worst first. */
export function errorLog(data) {
    const byPoint = Map.groupBy(events(data), (e) => e.point)
    return [...byPoint]
        .map(([point, own]) => {
            const state = replay(point, own)
            const mistakes = own.filter((e) => e.mistake).map((e) => ({ ...e.mistake, date: e.day })).reverse()
            return { ...state, level: level(state), mistakes }
        })
        .filter((row) => row.wrong)
        .sort((a, b) => b.score - a.score || b.wrong - a.wrong)
}

const words = (s) => s.trim().split(/\s+/)
/** Indexes of the words of `wrong` that `right` does not keep. */
export function wrongWords(wrong, right) {
    const a = words(wrong).map(plain)
    const b = words(right).map(plain)
    const len = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0))
    for (let i = a.length - 1; i >= 0; i--)
        for (let j = b.length - 1; j >= 0; j--) len[i][j] = a[i] === b[j] ? len[i + 1][j + 1] + 1 : Math.max(len[i + 1][j], len[i][j + 1])
    const out = []
    for (let i = 0, j = 0; i < a.length; ) {
        if (j < b.length && a[i] === b[j]) (i++, j++)
        else if (j >= b.length || len[i + 1][j] >= len[i][j + 1]) out.push(i++)
        else j++
    }
    return out
}

const shuffle = (list, random) => {
    const a = [...list]
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1))
        ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
}
const FRAMES = ['choose', 'tap-text', 'order', 'type-short']

/** Up to 5 exercises made from the learner's own mistakes, rotating through four frames. */
export function makeDrill(rows, random = Math.random) {
    const pool = rows.flatMap((row) => row.mistakes.filter((m) => m.wrong && m.right).map((m) => ({ ...m, point: row.point })))
    return shuffle(pool, random).slice(0, 5).map((m, i) => {
        const hits = wrongWords(m.wrong, m.right)
        const parts = words(m.right)
        let frame = FRAMES[i % FRAMES.length]
        if (frame === 'tap-text' && (!hits.length || hits.length > 3)) frame = 'type-short'
        if (frame === 'order' && (parts.length < 3 || parts.length > 14)) frame = 'choose'
        const base = { id: `drill-${i}`, frame, point: m.point, why: m.vi }
        if (frame === 'choose') {
            const options = shuffle([m.wrong, m.right], random)
            return { ...base, ask: 'Câu nào đúng?', options, right: [options.indexOf(m.right)] }
        }
        if (frame === 'tap-text') return { ...base, ask: 'Chạm vào chữ sai', text: m.wrong, hits: hits.map((word) => ({ word })) }
        if (frame === 'order') return { ...base, ask: 'Xếp thành câu đúng', parts }
        return { ...base, ask: 'Viết lại cho đúng', start: m.wrong, steps: [{ ask: m.wrong, answers: [m.right] }] }
    })
}

/** "phrase = meaning" per line, the meaning is optional. */
export const parseHeard = (text) =>
    text.split('\n').map((line) => {
        const [en, vi] = line.split('=').map((s) => s.trim())
        return { en, vi: vi || 'Cụm nghe sót: nói lại cụm này' }
    }).filter((x) => x.en)
