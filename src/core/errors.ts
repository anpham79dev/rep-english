/** Chưa làm được bây giờ, thử lại đúng lúc này. Không tính là một lần hỏng. */
export class Later extends Error {
    at: number
    constructor(at: number) {
        super('đợi')
        this.at = at
    }
}
/** Thử lại cũng vô ích, ví dụ sai khoá. */
export class Never extends Error {}
