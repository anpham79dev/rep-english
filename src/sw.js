// Vỏ app lấy từ máy trước, nên mở ngay cả khi mạng chập chờn. Bản mới tải ngầm, lần mở sau mới thay.
// vite.config.js điền phiên bản và danh sách file vào đây lúc build.
const CACHE = 'englishgym-__VERSION__'
const FILES = '__FILES__'

self.addEventListener('install', (e) => {
    // Thiếu một file thì không cài, giữ nguyên bản đang chạy. Bản nửa vời tệ hơn bản cũ.
    const files = FILES.map((f) => new Request(f, { cache: 'reload' }))
    e.waitUntil(caches.open(CACHE).then((c) => c.addAll(files)))
})
self.addEventListener('activate', (e) => {
    // Bước này chỉ chạy khi không còn tab nào dùng bản cũ, nên xoá bản cũ là an toàn.
    const clean = async () => {
        const old = (await caches.keys()).filter((k) => k.startsWith('englishgym-') && k !== CACHE)
        await Promise.all(old.map((k) => caches.delete(k)))
    }
    e.waitUntil(clean())
})
// Bạn bấm "Có bản mới" thì mới thay ngay.
self.addEventListener('message', (e) => e.data === 'use-new' && self.skipWaiting())
self.addEventListener('fetch', (e) => {
    const { request } = e
    if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
    const answer = async () => {
        const cache = await caches.open(CACHE)
        return (await cache.match(request, { ignoreSearch: true })) ?? fetch(request)
    }
    e.respondWith(answer())
})
