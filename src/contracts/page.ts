export interface Page<T> {
    rows: T[]
    after: IDBValidKey | null
}
