/** Tạo mã việc. Đồng hồ lùi lại hay bấm hai lần trong một mili giây thì mã vẫn tiến và không trùng. */
export function makeIds(device: string, now: () => number) {
    let last = 0
    let n = 0
    return () => {
        const t = Math.max(now(), last)
        n = t === last ? n + 1 : 0
        last = t
        return `${t.toString(36).padStart(9, '0')}-${device}-${n.toString(36).padStart(4, '0')}`
    }
}
