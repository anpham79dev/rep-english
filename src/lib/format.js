export const capitalize = (s) => s && s[0].toUpperCase() + s.slice(1)
export const shortDate = (d) => d.split('-').reverse().slice(0, 2).map(Number).join('/')
export const longDate = (d) => {
    const n = new Date(d + 'T00:00')
    const weekday = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][n.getDay()]
    return `${weekday}, ${n.getDate()}/${n.getMonth() + 1}`
}
export const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

/** Tách câu thành từng từ, kèm dạng bỏ dấu câu để tra trên YouGlish. */
export const wordsOf = (en) => en.split(/\s+/).map((word) => ({ word, lookup: word.replace(/[’‘]/g, "'").replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '') }))
export const youglish = (word) => `https://youglish.com/pronounce/${encodeURIComponent(word)}/english/us`
