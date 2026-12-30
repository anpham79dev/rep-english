import { mount } from 'svelte'
import '@fontsource/be-vietnam-pro/latin-400.css'
import '@fontsource/be-vietnam-pro/latin-500.css'
import '@fontsource/be-vietnam-pro/latin-600.css'
import '@fontsource/be-vietnam-pro/vietnamese-400.css'
import '@fontsource/be-vietnam-pro/vietnamese-500.css'
import '@fontsource/be-vietnam-pro/vietnamese-600.css'
import './style.css'
import App from './App.svelte'
import { app } from './app.svelte.js'

mount(App, { target: document.body })

if ('serviceWorker' in navigator) {
    if (import.meta.env.PROD) watchForUpdate()
    // Lúc phát triển thì gỡ bản cũ, để nó khỏi giữ lại các file đang sửa.
    else navigator.serviceWorker.getRegistrations().then((all) => all.forEach((r) => r.unregister()))
}

/** Bản mới tải ngầm rồi đứng chờ. Mở lại app thì tự dùng, muốn dùng ngay thì bấm ở thông báo. */
async function watchForUpdate() {
    const reg = await navigator.serviceWorker.register('sw.js')
    // Lần cài đầu tiên chưa có bản nào đang chạy, nên không phải là bản mới.
    const check = () => reg.waiting && navigator.serviceWorker.controller && (app.waitingUpdate = reg.waiting)
    check()
    reg.addEventListener('updatefound', () => reg.installing?.addEventListener('statechange', check))
}
