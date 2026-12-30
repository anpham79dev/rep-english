// Những thứ tính ra được hoặc chỉ của riêng máy này.
export interface Card {
    id: string
    kind: 'phrase' | 'family' | 'heard' | 'mistake' | 'frame'
    front: string
    back: string
    point: string
    step: 1 | 2 | 3 | 4 | 5 // năm bậc hỏi
    due: number
    memory: unknown // trạng thái của thuật toán ôn
}
export interface DayTotal {
    day: string
    n: number
    ok: number
    ms: number
}
export interface Plan {
    day: string
    week: number
    letter: 'A' | 'B' | 'C' | 'D'
    steps: { room: string; args: string[]; minutes: number }[]
}
export interface Writing {
    id: string
    kind: 'say' | 'write' | 'book' | 'story'
    ask: string
    text: string
    local?: 1
} // local: không gửi cho AI
export interface CacheRow {
    key: string
    value: unknown
    usedAt: number
}
export interface TempAudio {
    id: string
    blob: Blob
    expires: number
}
export interface Setting {
    key: string
    value: unknown
    secret?: 1
} // secret: không vào bản sao, không lên Drive, không vào nhật ký lỗi
export interface LogRow {
    id: string
    where: string
    message: string
}
