import type { IndexNames, StoreNames, StoreValue } from 'idb'
import type { Page } from '../contracts/page.ts'
import type { Db, Schema } from './db.ts'

/**
 * Lấy trang kế tiếp của một nhóm. `after` là khoá của dòng cuối đang thấy, trống là trang đầu.
 * Không đếm "trang số mấy", nên có dòng mới chen lên đầu cũng không lặp, không sót.
 */
export async function page<S extends StoreNames<Schema>>(
    db: Db,
    store: S,
    index: IndexNames<Schema, S>,
    group: IDBValidKey[],
    {
        after = null,
        size = 50,
        newest = false,
    }: { after?: IDBValidKey | null; size?: number; newest?: boolean } = {},
): Promise<Page<StoreValue<Schema, S>>> {
    const end = [...group, []] // mảng rỗng đứng sau mọi chữ và số
    const range = newest
        ? IDBKeyRange.bound(group, after ?? end, false, !!after)
        : IDBKeyRange.bound(after ?? group, end, !!after, false)
    const rows: StoreValue<Schema, S>[] = []
    let last: IDBValidKey | null = null
    let cursor = await db
        .transaction(store)
        .store.index(index)
        .openCursor(range as never, newest ? 'prev' : 'next')
    while (cursor && rows.length < size) {
        rows.push(cursor.value)
        last = cursor.key as IDBValidKey
        cursor = await cursor.continue()
    }
    return { rows, after: cursor ? last : null }
}
