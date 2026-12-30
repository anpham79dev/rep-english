// Mỗi phòng là một file tải riêng. Chuyển phòng nào từ code cũ sang thì thêm một dòng ở đây.
export const ROOMS: Record<string, () => Promise<{ default: any }>> = {}
