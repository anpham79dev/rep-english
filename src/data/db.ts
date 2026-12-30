import { openDB, type DBSchema, type IDBPDatabase, type StoreNames } from 'idb'
import type {
    Episode,
    Lesson,
    Pack,
    Passage,
    Question,
    StoredItem,
    Term,
    Test,
    Word,
} from '../contracts/content.ts'
import type { StudyEvent } from '../contracts/event.ts'
import type { Job } from '../contracts/job.ts'
import type {
    CacheRow,
    Card,
    DayTotal,
    LogRow,
    Plan,
    Setting,
    TempAudio,
    Writing,
} from '../contracts/state.ts'
import type { PointState } from '../core/levels.ts'

type Store<T, K extends string | number = string, I extends Record<string, IDBValidKey> = {}> = {
    key: K
    value: T
    indexes: I
}
export interface Schema extends DBSchema {
    packs: Store<Pack>
    tests: Store<Test, string, { source: [string, number, string] }>
    passages: Store<Passage, string, { test: [string, string] }>
    questions: Store<
        Question,
        string,
        {
            test: [string, number, string]
            part: [number, number, string]
            point: [string, number, number, string]
        }
    >
    words: Store<
        Word,
        string,
        { topic: [string, number, string]; layer: [string, number, string]; word: [string, string] }
    >
    items: Store<
        StoredItem,
        string,
        { type: [string, number, number, string]; point: [string, string, number, string] }
    >
    lessons: Store<Lesson>
    episodes: Store<Episode, number>
    terms: Store<Term>
    events: Store<
        StudyEvent,
        string,
        { day: [string, string]; point: [string, string]; ref: [string, string] }
    >
    texts: Store<Writing, string, { kind: [string, string] }>
    points: Store<PointState, string, { group: [string, number, string] }>
    cards: Store<Card, string, { due: [number, string]; step: [number, number, string] }>
    days: Store<DayTotal>
    plans: Store<Plan>
    jobs: Store<Job, string, { next: [string, string, number, number, string]; once: string }>
    aiCache: Store<CacheRow, string, { used: [number, string] }>
    audio: Store<TempAudio, string, { expires: [number, string] }>
    settings: Store<Setting>
    logs: Store<LogRow>
}
export type Db = IDBPDatabase<Schema>

// Chỉ mục nào cũng kết thúc bằng khoá chính, nên khoá không trùng và phân trang không sót, không lặp.
export const STORES: Record<
    StoreNames<Schema>,
    { key: string; index?: Record<string, string | string[]>; once?: true }
> = {
    packs: { key: 'id' },
    tests: { key: 'id', index: { source: ['source', 'addedAt', 'id'] } },
    passages: { key: 'id', index: { test: ['testId', 'id'] } },
    questions: {
        key: 'id',
        index: {
            test: ['testId', 'n', 'id'],
            part: ['part', 'dice', 'id'],
            point: ['point', 'level', 'dice', 'id'],
        },
    },
    words: {
        key: 'id',
        index: {
            topic: ['topic', 'rank', 'id'],
            layer: ['layer', 'rank', 'id'],
            word: ['word', 'id'],
        },
    },
    items: {
        key: 'id',
        index: { type: ['type', 'level', 'dice', 'id'], point: ['point', 'type', 'dice', 'id'] },
    },
    lessons: { key: 'id' },
    episodes: { key: 'week' },
    terms: { key: 'word' },
    events: {
        key: 'id',
        index: { day: ['day', 'id'], point: ['point', 'id'], ref: ['ref', 'id'] },
    },
    texts: { key: 'id', index: { kind: ['kind', 'id'] } },
    points: { key: 'point', index: { group: ['group', 'score', 'point'] } },
    cards: { key: 'id', index: { due: ['due', 'id'], step: ['step', 'due', 'id'] } },
    days: { key: 'day' },
    plans: { key: 'day' },
    jobs: {
        key: 'id',
        index: { next: ['lane', 'state', 'prio', 'runAt', 'id'], once: 'once' },
        once: true,
    },
    aiCache: { key: 'key', index: { used: ['usedAt', 'key'] } },
    audio: { key: 'id', index: { expires: ['expires', 'id'] } },
    settings: { key: 'key' },
    logs: { key: 'id' },
}

/** Mở kho. Chỉ thêm ngăn và chỉ mục còn thiếu, không bao giờ xoá. Thêm ngăn mới thì tăng version. */
export const openDb = (name = 'englishgym4', version = 1): Promise<Db> =>
    openDB<Schema>(name, version, {
        upgrade(db, _old, _new, tx) {
            for (const store of Object.keys(STORES) as StoreNames<Schema>[]) {
                const { key, index = {}, once } = STORES[store]
                const s = db.objectStoreNames.contains(store)
                    ? tx.objectStore(store)
                    : db.createObjectStore(store, { keyPath: key })
                for (const [name, path] of Object.entries(index))
                    if (!s.indexNames.contains(name as never))
                        s.createIndex(name as never, path, { unique: !!once && name === 'once' })
            }
        },
        // Tab khác vừa mở bản mới hơn thì nhường, không giữ kho lại.
        blocking: (_current, _blocked, e) => (e.target as IDBDatabase).close(),
    })
