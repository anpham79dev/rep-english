import { mount } from 'svelte'
import './style.css'
import App from './App.svelte'

mount(App, { target: document.body })

if ('serviceWorker' in navigator) {
    if (import.meta.env.PROD) navigator.serviceWorker.register('sw.js')
    // Lúc phát triển thì gỡ bản cũ, để nó khỏi giữ lại các file đang sửa.
    else navigator.serviceWorker.getRegistrations().then((all) => all.forEach((r) => r.unregister()))
}
