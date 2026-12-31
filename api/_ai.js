// Calls Gemini for the signed-in user, so the key stays on the server
import { isAllowed } from './_sync.js'

const fail = (status, message) => new Response(message, { status })

export async function handle(request, account, env, send = fetch) {
    if (request.method !== 'POST') return fail(405, 'Không hỗ trợ.')
    if (!isAllowed(account, request.headers.get('authorization'))) return fail(401, 'Hết phiên đăng nhập, đăng nhập lại.')
    if (!env.GEMINI_API_KEY) return fail(503, 'Chưa có GEMINI_API_KEY trên máy chủ. Trong lúc đó hãy dùng cách chép và dán.')
    const { prompt, audio = [] } = await request.json()
    const parts = [{ text: String(prompt) }, ...audio.map(({ mimeType, data }) => ({ inlineData: { mimeType, data } }))]
    const model = env.GEMINI_MODEL || 'gemini-flash-latest'
    const r = await send(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
        body: JSON.stringify({ contents: [{ parts }] }),
        signal: AbortSignal.timeout(55_000),
    }).catch(() => null)
    if (r?.status === 429) return fail(429, 'Hết hạn mức Gemini, thử lại sau.')
    if (!r?.ok) return fail(502, `Gemini chưa trả lời được${r ? `, mã ${r.status}` : ''}.`)
    const data = await r.json()
    const text = (data.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? '').join('')
    return text ? Response.json({ text }) : fail(502, 'Gemini trả về rỗng.')
}
