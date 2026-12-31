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

addEventListener('unhandledrejection', ({ reason }) => {
    if (!app.toast && !['AbortError', 'NotAllowedError'].includes(reason?.name)) app.notify('Có lỗi: ' + (reason?.message ?? reason))
})

if ('serviceWorker' in navigator) {
    if (import.meta.env.PROD) watchForUpdate()
    else navigator.serviceWorker.getRegistrations().then((all) => all.forEach((r) => r.unregister()))
}

async function watchForUpdate() {
    const reg = await navigator.serviceWorker.register('sw.js')
    const check = () => reg.waiting && navigator.serviceWorker.controller && (app.waitingUpdate = reg.waiting)
    check()
    reg.addEventListener('updatefound', () => reg.installing?.addEventListener('statechange', check))
}
