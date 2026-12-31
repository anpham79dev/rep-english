export interface Job {
    id: string
    once: string
    lane: 'ai' | 'net' | 'local'
    kind: string
    data: unknown
    prio: 0 | 1 | 2
    state: 'wait' | 'doing' | 'dead'
    runAt: number
    until?: number
    tries: number
    lease?: string
    again?: 1
    error?: string
}
