// vite.config.js fills these in
const CACHE = 'englishgym-__VERSION__'
const FILES = '__FILES__'

self.addEventListener('install', (e) => {
    // all files or none
    const files = FILES.map((f) => new Request(f, { cache: 'reload' }))
    e.waitUntil(caches.open(CACHE).then((c) => c.addAll(files)))
})
self.addEventListener('activate', (e) => {
    const clean = async () => {
        const old = (await caches.keys()).filter((k) => k.startsWith('englishgym-') && k !== CACHE)
        await Promise.all(old.map((k) => caches.delete(k)))
    }
    e.waitUntil(clean())
})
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
