import { nextReset } from '../core/quota.ts'
import { Later, Never } from '../core/errors.ts'

/** Đổi file tiếng sang chữ để gửi kèm. Gemini nhận WAV, MP3, AAC, OGG, FLAC, không nhận WebM. */
async function audioPart(audio: Blob) {
    const bytes = new Uint8Array(await audio.arrayBuffer())
    let raw = ''
    for (let i = 0; i < bytes.length; i += 32768)
        raw += String.fromCharCode(...bytes.subarray(i, i + 32768))
    return { inlineData: { mimeType: audio.type.split(';')[0], data: btoa(raw) } }
}

/** Gọi Gemini và đổi mọi kiểu lỗi về ba loại hàng đợi hiểu: thử lại, đợi tới giờ, bỏ. */
export const makeGemini =
    (model: string, key: () => Promise<string>, now = Date.now, send: typeof fetch = fetch) =>
    async (prompt: string, signal?: AbortSignal, audio?: Blob): Promise<string> => {
        const parts = [{ text: prompt }, ...(audio ? [await audioPart(audio)] : [])]
        const limit = AbortSignal.timeout(audio ? 4e4 : 2e4) // gửi tiếng lâu hơn gửi chữ
        const r = await send(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'x-goog-api-key': await key() },
                body: JSON.stringify({ contents: [{ parts }] }),
                signal: AbortSignal.any([limit, ...(signal ? [signal] : [])]),
            },
        )
        if (r.ok) {
            const data = await r.json()
            return (data.candidates?.[0]?.content?.parts ?? [])
                .map((p: { text?: string }) => p.text ?? '')
                .join('')
        }
        const detail = await r.text()
        const seconds = Number(/"retryDelay":\s*"(\d+)/.exec(detail)?.[1] ?? 30)
        if (r.status === 429)
            throw new Later(/PerDay/.test(detail) ? nextReset(now()) : now() + seconds * 1000)
        if (r.status >= 500) throw new Error('Gemini đang bận')
        throw new Never(`Gemini từ chối, mã ${r.status}`)
    }
