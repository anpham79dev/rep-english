// Ghi âm. Cứ 5 giây lưu tạm một lần, nên lỡ tắt web vẫn lấy lại được phần đã nói.
const FORMATS = ['audio/mp4;codecs=mp4a.40.2', 'audio/webm;codecs=opus', 'audio/webm', '']
const ERRORS = {
    NotAllowedError: 'Micro đang bị chặn. Mở cài đặt trang web và cho phép micro.',
    NotFoundError: 'Không tìm thấy micro.',
}

export async function recordAudio({ maxSeconds, onTick, onAutosave, onDone }) {
    if (!window.MediaRecorder || !navigator.mediaDevices) throw new Error('Trình duyệt này không ghi âm được.')
    const mic = await navigator.mediaDevices
        .getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
        .catch((e) => {
            throw new Error(ERRORS[e.name] ?? `Không mở được micro (${e.name}).`)
        })
    const mimeType = FORMATS.find((d) => !d || MediaRecorder.isTypeSupported(d))
    const recorder = new MediaRecorder(mic, { ...(mimeType && { mimeType }), audioBitsPerSecond: 32000 })
    const chunks = []
    const startedAt = Date.now()
    const elapsed = () => Math.min(maxSeconds, (Date.now() - startedAt) / 1000)
    // Bỏ phần ";codecs=" vì bảng Chia sẻ chỉ nhận kiểu gốc.
    const mergeChunks = () => new Blob(chunks, { type: (recorder.mimeType || 'audio/webm').split(';')[0] })
    const stop = () => recorder.state !== 'inactive' && recorder.stop()
    // Đo độ to để vẽ dải nói, nhìn là biết micro có nghe được không.
    const ctx = window.AudioContext && new AudioContext()
    const analyser = ctx?.createAnalyser()
    if (analyser) ctx.createMediaStreamSource(mic).connect(analyser)
    const samples = new Uint8Array(analyser?.fftSize ?? 0).fill(128)
    const loudness = () => {
        analyser?.getByteTimeDomainData(samples)
        return Math.min(1, samples.reduce((m, x) => Math.max(m, Math.abs(x - 128)), 0) / 90)
    }
    const timer = setInterval(() => {
        onTick(elapsed(), loudness())
        if (elapsed() >= maxSeconds) stop()
    }, 100)
    recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data)
        if (chunks.length % 5 === 0 && recorder.state === 'recording') onAutosave(mergeChunks(), elapsed())
    }
    recorder.onstop = () => {
        clearInterval(timer)
        ctx?.close()
        mic.getTracks().forEach((t) => t.stop())
        onDone(mergeChunks(), Math.round(elapsed()))
    }
    recorder.start(1000)
    return stop
}

/** Xin micro trước, để lúc thi không mất giây nào vì hộp hỏi quyền. */
export const askMic = () =>
    navigator.mediaDevices.getUserMedia({ audio: true }).then(
        (mic) => mic.getTracks().forEach((t) => t.stop()),
        (e) => { throw new Error(ERRORS[e.name] ?? `Không mở được micro (${e.name}).`) },
    )

/** Nối nhiều bản ghi thành một file WAV, cách nhau 2 giây, để chỉ phải gửi Gemini một file. */
export async function mergeToWav(blobs, rate = 16000) {
    const ctx = new OfflineAudioContext(1, 1, rate)
    const parts = await Promise.all(blobs.map(async (b) => (await ctx.decodeAudioData(await b.arrayBuffer())).getChannelData(0)))
    const gap = rate * 2
    const samples = new Int16Array(parts.reduce((s, x) => s + x.length + gap, 0))
    let at = 0
    for (const x of parts) {
        for (let i = 0; i < x.length; i++) samples[at + i] = Math.max(-1, Math.min(1, x[i])) * 32767
        at += x.length + gap
    }
    const head = new DataView(new ArrayBuffer(44))
    const word = (offset, s) => [...s].forEach((c, i) => head.setUint8(offset + i, c.charCodeAt(0)))
    word(0, 'RIFF'); word(8, 'WAVEfmt '); word(36, 'data')
    for (const [offset, x] of [[4, 36 + samples.byteLength], [16, 16], [24, rate], [28, rate * 2], [40, samples.byteLength]]) head.setUint32(offset, x, true)
    for (const [offset, x] of [[20, 1], [22, 1], [32, 2], [34, 16]]) head.setUint16(offset, x, true)
    return new Blob([head, samples], { type: 'audio/wav' })
}

export const audioFile = (blob, name) =>
    new File([blob], name + ({ 'audio/mp4': '.m4a', 'audio/wav': '.wav' }[blob.type] ?? '.weba'), { type: blob.type })
