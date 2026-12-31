import * as core from '../lib/core.js'

export const local = {
    get: (k) => JSON.parse(localStorage.getItem('eg:' + k) ?? 'null'),
    set: (k, x) => localStorage.setItem('eg:' + k, JSON.stringify(x)),
}
/** A JSON file from public/content. */
export const loadContent = async (name) => (await fetch(`content/${name}.json`)).json()
export const readClipboard = async () => (await navigator.clipboard?.readText?.().catch(() => '')) ?? ''
export const copyText = (text) =>
    navigator.clipboard?.writeText(text).then(() => true, () => false) ?? Promise.resolve(false)
export const emptyBars = () => Array.from({ length: 60 }, () => ({ height: 0, stuck: false }))
export const barAt = (bars, seconds, maxSeconds) => bars[Math.min(59, Math.floor((seconds / maxSeconds) * 60))]
export const raiseBar = (bar, loudness) => (bar.height = Math.max(bar.height, 12 + loudness * 88))
export const canShareFile = (file) => !!file && matchMedia('(pointer: coarse)').matches && !!navigator.canShare?.({ files: [file] })
export const wordId = (en) => 'word-' + core.hash(en.toLowerCase())
