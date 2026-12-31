// Exercises: the 100 task types, smart cards and the 52-week plan
import { addDays, daysBetween, shuffle } from './core.js'

/** The fields every item shares, filled in so each file stays short. */
export function toItem(type, raw, i = 0) {
    return { id: `t${type.n}-${i}`, type: type.name, level: 1, ...raw, frame: type.frame, grade: raw.grade ?? (type.frame === 'type-long' ? 'match' : 'rule'), typeId: type.n }
}

const PLAN_START = '2027-01-04'
export const weekOf = (date) => Math.min(52, Math.max(1, Math.floor(daysBetween(PLAN_START, date) / 7) + 1))
export const weekStart = (week) => addDays(PLAN_START, (week - 1) * 7)

/** Types not played for the longest come first, one per group before repeating a group. */
export function mixTypes(types, plays, count = 5, random = Math.random) {
    const last = new Map()
    for (const p of plays) last.set(p.type, Math.max(last.get(p.type) ?? 0, p.createdAt))
    const sorted = [...types].map((t) => [t, last.get(t.n) ?? 0, random()]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(([t]) => t)
    const picked = []
    for (const pass of [true, false])
        for (const t of sorted) if (picked.length < count && !picked.includes(t) && !(pass && picked.some((p) => p.group === t.group))) picked.push(t)
    return picked
}

export const MISTAKE_LINE = `list at most 3 of my mistakes, one per line, exactly like this:
LOI: what I said => the correct sentence => lý do bằng tiếng Việt`

export function gamePrompt(type, week) {
    return `Play one short English practice game with me. I am a Vietnamese learner, around TOEIC 550.
Game: ${type.name}. Rules (in Vietnamese): ${type.how}. Example: ${type.example}
This week's grammar: ${week.grammar}. Situation: ${week.situation || 'daily work'}. Words: ${week.words || 'office'}.
Give one turn at a time and wait for my answer. Keep your English simple.
When we finish, ${MISTAKE_LINE}`
}

export function episodePrompt(week) {
    const { episode } = week
    return `Role-play with me in simple English. I am a new developer at Quillport, a 14-person event rental company.
Episode: ${episode.title}. What happens (in Vietnamese): ${episode.story}. My goal (in Vietnamese): ${episode.goal}.
Grammar to use: ${week.grammar}. You play the other people. Say one short turn and wait for me. Do not solve the goal for me.
When I reach the goal, ${MISTAKE_LINE}`
}

export const interviewPrompt = (questions) => `Interview me for a junior web developer job. Ask these questions one at a time, with one follow-up each, and wait for my answer:
${questions.join('\n')}
At the end ${MISTAKE_LINE}`

/** Asks whether a free answer is right. */
export const verdictPrompt = (item, said) => `A Vietnamese learner did an English exercise.
Task (may be in Vietnamese): ${item.ask ?? item.steps?.[0]?.ask}
${item.source ? `Source: ${item.source}\n` : ''}${item.answers ? `One accepted answer: ${item.answers[0]}\n` : ''}Learner wrote: ${said}
Reply in exactly three lines: DUNG or SAI (SAI if the task is not done or the English has a mistake); the corrected sentence; one short reason in Vietnamese.`

export function parseVerdict(text) {
    const [first, right = '', why = ''] = text.replace(/\*/g, '').split('\n').map((s) => s.trim()).filter(Boolean)
    const verdict = /^(DUNG|ĐÚNG|SAI)\b/i.exec(first ?? '')?.[1]
    return verdict ? { ok: !/^SAI/i.test(verdict), right, why } : null
}

/** Reads the "LOI: wrong => right => reason" lines of a pasted answer. */
export const parseMistakes = (text) =>
    text.split('\n').flatMap((line) => {
        const [wrong, right, vi] = line.replace(/^[\s*-]*LOI\s*:?/i, '').split(/=>|⇒|→/).map((s) => s.replace(/\*/g, '').trim())
        return wrong && right ? [{ wrong, right, vi: vi ?? '' }] : []
    })

/** One exercise per saved sentence, harder as its review level goes up. */
export function cardItems(cards, all, random = Math.random) {
    return cards.map((card, i) => {
        const words = card.en.trim().split(/\s+/)
        const base = { id: `card-${i}`, card }
        const others = [...new Set(all.map((s) => s.vi).filter((vi) => vi !== card.vi))]
        if (card.level === 0 && others.length >= 2) {
            const options = shuffle([card.vi, ...shuffle(others, random).slice(0, 2)], random)
            return { ...base, frame: 'choose', ask: 'Câu này nghĩa là gì?', text: card.en, options, right: [options.indexOf(card.vi)] }
        }
        if (card.level === 1 && words.length > 1) {
            const gap = words.reduce((best, w, at) => (w.length > words[best].length ? at : best), 0)
            const answer = words[gap].replace(/[^\p{L}\p{N}']/gu, '')
            const shown = words.map((w, at) => (at === gap ? w.replace(answer, '___') : w)).join(' ')
            return { ...base, frame: 'type-short', ask: card.vi, steps: [{ ask: shown, answers: [answer] }] }
        }
        if (card.level === 2 && words.length >= 3 && words.length <= 14) return { ...base, frame: 'order', ask: card.vi, parts: words }
        return { ...base, frame: 'type-short', ask: 'Nói to rồi gõ câu tiếng Anh', steps: [{ ask: card.vi, answers: [card.en] }] }
    })
}

/** A question of the grammar bank as a choose item. */
export const bankItem = (q) => ({ id: q.id, frame: 'choose', grade: 'rule', ask: 'Chọn từ đúng', text: q.text.replace('[...]', '___'), options: q.options, right: [q.answer], why: q.explanation, point: `grammar:${q.lesson}` })

export function seeded(seed) {
    let x = [...seed].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
    return () => ((x = (x * 1664525 + 1013904223) >>> 0) / 2 ** 32)
}

export const take = (list, count, random = Math.random) => shuffle(list, random).slice(0, count)

/** Types played through the question bank, with the size and rules of a run. */
export const BANK_TYPES = { 37: { count: 10 }, 95: { count: 10, weak: true, heal: 2 }, 96: { count: 10, monthly: true }, 99: { count: 100, lives: 3 } }

/** Tests of any time: from the bank (`bank`) or from sample types (`types`). */
export const CHECKS = [
    { key: 'warmup', name: 'Khởi động', note: '5 câu trộn, 2 phút', bank: { count: 5 } },
    { key: 'mixed', name: 'Ngữ pháp trộn', note: '40 câu, mọi bài', bank: { count: 40 } },
    { key: 'weak', name: 'Đề từ Sổ lỗi', note: '30 câu trúng 6 điểm yếu nhất', bank: { count: 30, weak: 6 } },
    { key: 'missed', name: 'Câu sai quay lại', note: 'Câu ngữ pháp từng sai', bank: { count: 20, missed: true } },
    { key: 'survival', name: 'Sinh tồn', note: 'Sai 3 câu là dừng', bank: { count: 100, lives: 3 } },
    { key: 'family', name: 'Họ từ', note: 'Đúng dạng từ', types: [25] },
    { key: 'collocation', name: 'Cụm đi cùng nhau', note: 'make hay do, meet hay reach', types: [22, 33] },
    { key: 'words', name: 'Từ vựng', note: 'Nghĩa, định nghĩa, từ trong câu', types: [20, 21, 26, 27] },
    { key: 'wrong', name: 'Tìm chỗ sai', note: 'Mỗi câu sai một chỗ', types: [9, 10] },
    { key: 'translate', name: 'Việt sang Anh', note: 'Gõ cả câu', types: [57, 58] },
    { key: 'speed', name: 'Đọc nhanh', note: 'Bài biến mất rồi mới hỏi', types: [52] },
]
