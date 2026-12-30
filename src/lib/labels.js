// Chữ và danh sách cố định dùng ở nhiều màn hình.
export const VERSION = 'v' + __APP_VERSION__
/** Khoá, tên, icon, tên nhóm đứng trước mục đó trên thanh bên. */
export const SCREENS = [['home', 'Hôm nay', 'house'], ['exams', 'Luyện đề', 'clipboard-check', 'Luyện tập'], ['topics', 'Nói 15 đề', 'mic'], ['grammar', 'Ngữ pháp', 'book-open'], ['stats', 'Thống kê', 'chart-column', 'Theo dõi'], ['sentences', 'Câu đã lưu', 'library']]
/** Mỗi đề học trong 3 ngày, mỗi ngày một mục đích. */
export const DAYS = [['Nói lần đầu', 'Nói thử, rồi nhờ Gemini sửa câu'], ['Đọc bài mẫu', 'Đọc bài mẫu, học từ mới, nói lại'], ['Nói trọn', 'Nói hết giờ, bí tối đa 1 chỗ là đạt']]
export const SPECIAL_DAYS = { weekend: 'Ôn', buffer: 'Bù', rest: 'Nghỉ', code: 'Code', gate: 'Kiểm', appointment: 'Hẹn' }
export const CALENDAR_LEGEND = { done: 'Đã học', upcoming: 'Sắp tới', rest: 'Nghỉ', missed: 'Lỡ' }
export const WEEK_LABELS = { full: 'Đủ đọc, nói, viết', partial: 'Mới học một phần', missed: 'Không học', waiting: 'Hôm nay chưa học', upcoming: 'Chưa tới' }
export const STATUS_LABELS = { new: 'Chưa luyện', practicing: 'Đang luyện', passed: 'Đạt', retry: 'Cần quay lại' }
export const SENTENCE_KINDS = { stuck: 'Chỗ bí', grammar: 'Ngữ pháp', word: 'Từ mới', phrase: 'Gặp trong bài' }
export const EXAM_TABS = [['reading', 'Đọc'], ['speaking', 'Nói'], ['writing', 'Viết']]
export const TASK_KINDS = { speaking: 'Nói', writing: 'Viết' }
