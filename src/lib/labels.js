// Chữ và danh sách cố định dùng ở nhiều màn hình.
export const VERSION = 'v' + __APP_VERSION__
export const SCREENS = [['home', 'Hôm nay', 'house'], ['exams', 'Luyện đề', 'clipboard-check'], ['topics', 'Nói 15 đề', 'mic'], ['grammar', 'Ngữ pháp', 'book-open'], ['stats', 'Thống kê', 'chart-column'], ['sentences', 'Câu đã lưu', 'library']]
/** Mỗi đề học trong 3 ngày, mỗi ngày một mục đích. */
export const DAYS = [['Nói lần đầu', 'Nói thử, rồi nhờ Gemini sửa câu'], ['Nghe và đọc', 'Nghe bài mẫu, học từ mới, nói lại'], ['Nói trọn', 'Nói hết giờ, bí tối đa 1 chỗ là đạt']]
export const SPECIAL_DAYS = { weekend: 'Ôn', buffer: 'Bù', rest: 'Nghỉ', code: 'Code', gate: 'Kiểm', appointment: 'Hẹn' }
export const CALENDAR_LEGEND = { done: 'Đã học', upcoming: 'Sắp tới', rest: 'Nghỉ', missed: 'Lỡ' }
export const WEEK_LABELS = { full: 'Đủ 4 kĩ năng', partial: 'Chưa đủ 4 kĩ năng', missed: 'Không học', waiting: 'Hôm nay chưa học', upcoming: 'Chưa tới' }
export const STATUS_LABELS = { new: 'Chưa luyện', practicing: 'Đang luyện', passed: 'Đạt', retry: 'Cần quay lại' }
export const SENTENCE_KINDS = { stuck: 'Chỗ bí', grammar: 'Ngữ pháp', word: 'Từ mới', phrase: 'Gặp trong bài' }
export const EXAM_TABS = [['lr', 'Nghe và đọc'], ['speaking', 'Nói'], ['writing', 'Viết'], ['dictation', 'Chép chính tả']]
export const TASK_KINDS = { speaking: 'Nói', writing: 'Viết', dictation: 'Chép chính tả' }
