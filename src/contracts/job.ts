// Một việc trong hàng đợi.
export interface Job {
    id: string
    once: string // cùng khoá thì chỉ có một việc trong hàng
    lane: 'ai' | 'net' | 'local' // mỗi làn chạy một việc một lúc
    kind: string
    data: unknown
    prio: 0 | 1 | 2 // 0 là bạn đang chờ, 2 là làm lúc rảnh
    state: 'wait' | 'doing' | 'dead'
    runAt: number // sớm nhất lúc nào được làm. Khi đang làm thì là giờ hết hạn giữ
    until?: number // quá giờ này thì bỏ, ví dụ tiếng thu tạm sau 24 giờ
    tries: number
    lease?: string
    again?: 1 // có thêm việc cùng khoá trong lúc đang làm
    error?: string
}
