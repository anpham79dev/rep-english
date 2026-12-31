import type { Item } from './item.ts'

export interface Pack {
    id: string
    version: number
    rows: number
    installedAt: number
}
export interface Test {
    id: string
    source: 'own' | 'ets' | 'made'
    name: string
    addedAt: number
}
export interface Passage {
    id: string
    testId: string
    part: number
    text: string
}
export interface Question {
    id: string
    testId: string
    part: number
    n: number
    passageId?: string
    stem: string
    options: string[]
    right: string
    why?: string
    trap?: string
    point: string
    level: number
    dice: number
}
export interface Word {
    id: string
    word: string
    vi: string
    topic: string
    layer: string
    rank: number
    family: string[]
    phrases: string[]
    examples: string[]
}
export type StoredItem = Item & { dice: number }
export interface Lesson {
    id: string
    title: string
    body: string
    traps: string[]
}
export interface Episode {
    week: number
    title: string
    goal: string
    docs: { kind: string; text: string }[]
    offline: Item[]
}
export interface Term {
    word: string
    ids: string[]
}
