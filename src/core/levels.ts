import type { StudyEvent } from '../contracts/event.ts'

export interface PointState {
    point: string
    upTo: string
    seen: number
    wrong: number
    read: 0 | 1
    said: 0 | 1
    free: { day: string; ok: 0 | 1 }[]
    recent: (0 | 1 | 2)[]
    group: 'few' | 'wrong' | 'lucky' | 'better' | 'done'
    score: number
}
export const empty = (point: string): PointState => ({
    point,
    upTo: '',
    seen: 0,
    wrong: 0,
    read: 0,
    said: 0,
    free: [],
    recent: [],
    group: 'few',
    score: 0,
})
const bad = (xs: number[]) => xs.filter((x) => x === 0).length

function groupOf(seen: number, recent: number[]): PointState['group'] {
    if (seen < 5) return 'few'
    const late = recent.slice(-5)
    if (!bad(late)) return late.includes(2) ? 'lucky' : 'done'
    return bad(late) < bad(recent.slice(0, -5)) ? 'better' : 'wrong'
}
export function add(s: PointState, e: StudyEvent): PointState | null {
    if (e.kind === 'void' || e.id <= s.upTo) return null
    if (e.ok === undefined) return { ...s, upTo: e.id }
    const made = e.via === 'say' || e.via === 'write'
    const recent = [...s.recent, e.ok && e.sure === 0 ? 2 : e.ok].slice(-10) as PointState['recent']
    const seen = s.seen + 1
    const wrong = s.wrong + (e.ok ? 0 : 1)
    return {
        point: s.point,
        upTo: e.id,
        seen,
        wrong,
        read: e.ok ? 1 : s.read,
        said: e.ok && made ? 1 : s.said,
        free: e.free && e.via === 'say' ? [...s.free, { day: e.day, ok: e.ok }].slice(-3) : s.free,
        recent,
        group: groupOf(seen, recent),
        score: bad(recent) * 100 + Math.min(wrong, 99),
    }
}
export function live(events: StudyEvent[]): StudyEvent[] {
    const dropped = new Set(events.filter((e) => e.kind === 'void').map((e) => e.ref))
    return events.filter((e) => e.kind !== 'void' && !dropped.has(e.id))
}
export const replay = (point: string, events: StudyEvent[]): PointState =>
    live(events)
        .sort((a, b) => (a.id < b.id ? -1 : 1))
        .reduce((s, e) => add(s, e) ?? s, empty(point))

export function level(s: PointState): 0 | 1 | 2 | 3 {
    const days = new Set(s.free.filter((x) => x.ok).map((x) => x.day))
    if (s.free.length === 3 && days.size === 3) return 3
    return s.said ? 2 : s.read
}
