import type { StudyEvent } from '../contracts/event.ts'

export interface PointState {
    point: string
    upTo: string // đã tính tới việc nào
    seen: number
    wrong: number
    read: 0 | 1 // từng đúng khi đọc
    said: 0 | 1 // từng nói hoặc viết đúng
    free: { day: string; ok: 0 | 1 }[] // 3 lần tự nói gần nhất
    recent: (0 | 1 | 2)[] // 10 lần gần nhất: sai, đúng, đúng mà đoán
    group: 'few' | 'wrong' | 'lucky' | 'better' | 'done'
    score: number // càng cao càng hại, dùng để xếp Sổ lỗi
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

/** Chưa đủ để biết, đang hay sai, đúng nhờ may, đang giảm, đã hết. */
function groupOf(seen: number, recent: number[]): PointState['group'] {
    if (seen < 5) return 'few'
    const late = recent.slice(-5)
    if (!bad(late)) return late.includes(2) ? 'lucky' : 'done'
    return bad(late) < bad(recent.slice(0, -5)) ? 'better' : 'wrong'
}
/** Cộng thêm một việc. Trả về null khi việc này cũ hơn chỗ đã tính, lúc đó phải gọi replay. */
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
/** Bỏ những việc đã bị bấm "Tôi không nói vậy". */
export function live(events: StudyEvent[]): StudyEvent[] {
    const dropped = new Set(events.filter((e) => e.kind === 'void').map((e) => e.ref))
    return events.filter((e) => e.kind !== 'void' && !dropped.has(e.id))
}
/** Tính lại một điểm từ đầu. Dùng khi có việc cũ từ máy khác chen vào, hoặc có việc bị bỏ. */
export const replay = (point: string, events: StudyEvent[]): PointState =>
    live(events)
        .sort((a, b) => (a.id < b.id ? -1 : 1))
        .reduce((s, e) => add(s, e) ?? s, empty(point))

/** 0 chưa gặp, 1 nhận ra, 2 nói được khi được nhắc, 3 tự bật ra. */
export function level(s: PointState): 0 | 1 | 2 | 3 {
    const days = new Set(s.free.filter((x) => x.ok).map((x) => x.day))
    if (s.free.length === 3 && days.size === 3) return 3
    return s.said ? 2 : s.read
}
