// Một trang của danh sách dài. after trống là hết.
export interface Page<T> {
    rows: T[]
    after: IDBValidKey | null
}
