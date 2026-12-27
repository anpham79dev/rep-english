// Lấy từ mạng trước, mất mạng mới dùng bản đã lưu, để sửa web xong là điện thoại chạy bản mới.
// vite.config.js điền phiên bản và danh sách file vào đây lúc build.
const CACHE = 'englishgym-__VERSION__'
const FILES = '__FILES__'
self.addEventListener('install', (e) => {
    self.skipWaiting()
    // Thiếu một file cũng không làm hỏng cả lần cài.
    e.waitUntil(caches.open(CACHE).then((cache) => Promise.allSettled(FILES.map((f) => cache.add(f)))))
})
self.addEventListener('activate', (e) =>
    e.waitUntil(
        (async () => {
            const old = (await caches.keys()).filter((k) => k.startsWith('englishgym-') && k !== CACHE)
            await Promise.all(old.map((k) => caches.delete(k)))
            await self.clients.claim()
        })(),
    ),
)
self.addEventListener('fetch', (e) => {
    const { request } = e
    if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
    e.respondWith(
        fetch(request)
            .then((response) => {
                if (response.ok) {
                    const copy = response.clone()
                    e.waitUntil(caches.open(CACHE).then((cache) => cache.put(request, copy)))
                }
                return response
            })
            .catch(async () => (await caches.match(request, { ignoreSearch: true })) ?? Response.error()),
    )
})
