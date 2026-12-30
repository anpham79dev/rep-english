// Hạn mức ngày của Gemini tính lại lúc nửa đêm giờ California, tức 14 hoặc 15 giờ ở Việt Nam.
const california = new Intl.DateTimeFormat('sv', { timeZone: 'America/Los_Angeles' })
export const quotaDay = (now: number) => california.format(now)

export function nextReset(now: number): number {
    let [low, high] = [now, now + 26 * 36e5]
    while (high - low > 1) {
        const mid = Math.floor((low + high) / 2)
        if (quotaDay(mid) === quotaDay(now)) low = mid
        else high = mid
    }
    return high
}

export interface Quota {
    perMinute: number
    perDay: number
    keep: number
} // keep: phần chừa cho lúc bạn đang học
export interface Used {
    day: string
    count: number
    recent: number[]
}

/** Được gọi AI ngay không. Không được thì cho biết sớm nhất lúc nào. */
export function allow(
    q: Quota,
    u: Used,
    now: number,
    live: boolean,
): { ok: true } | { ok: false; at: number } {
    const count = u.day === quotaDay(now) ? u.count : 0
    if (count >= q.perDay - (live ? 0 : q.keep)) return { ok: false, at: nextReset(now) }
    const inMinute = u.recent.filter((t) => t > now - 6e4)
    if (inMinute.length >= q.perMinute)
        return { ok: false, at: inMinute[inMinute.length - q.perMinute]! + 6e4 }
    return { ok: true }
}
