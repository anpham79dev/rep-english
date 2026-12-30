// Một việc đã làm. Chỉ ghi thêm, không sửa, không xoá. Mọi con số trong app đều tính ra từ đây.
export interface StudyEvent {
    id: string // giờ-máy-số thứ tự, sắp theo chữ cái cũng là sắp theo giờ
    day: string // 2027-01-04, theo giờ trên máy
    kind:
        | 'answer'
        | 'review'
        | 'say'
        | 'write'
        | 'stuck'
        | 'listen'
        | 'choice'
        | 'like'
        | 'skip'
        | 'save' // tự lưu một thẻ
        | 'edit' // tự sửa một thẻ
        | 'void' // bỏ một việc cũ
    point?: string // 'grammar:he-she-s', 'phrase:meet the deadline'
    via?: 'read' | 'write' | 'say'
    free?: 0 | 1 // 1 là tự bật ra, không ai nhắc
    ok?: 0 | 1
    sure?: 0 | 1 | 2 // đoán, ngờ ngợ, chắc
    ms?: number
    ref?: string // câu, thẻ, bài nào. Với 'void' là mã việc bị bỏ
    said?: string
    right?: string
    why?: string
    card?: {
        kind: 'phrase' | 'family' | 'heard' | 'mistake' | 'frame'
        front: string
        back: string
    } // chỉ có ở 'save' và 'edit'
}
