export class Later extends Error {
    at: number
    constructor(at: number) {
        super('đợi')
        this.at = at
    }
}
export class Never extends Error {}
