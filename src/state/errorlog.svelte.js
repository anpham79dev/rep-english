// Error log, its drills and listening outside the app. Mixed into App in app.svelte.js.
import * as core from '../lib/core.js'
import { errorLog, makeDrill, parseHeard } from '../lib/errorlog.js'

export const withErrorLog = (Base) => class extends Base {
    statsTab = $state('stats')
    errorRows = $derived(errorLog(this))

    pointName(point) {
        const [kind, id] = point.split(':')
        if (kind === 'grammar') return this.cardOf(+id).name
        if (kind === 'part') return `Part ${id}`
        return kind === 'writing' ? 'Lỗi khi viết' : 'Lỗi khi thi nói'
    }
    startDrill(rows = this.errorRows) {
        const items = makeDrill(rows)
        if (!items.length) return this.notify('Chưa có câu sai nào được Gemini sửa để luyện.')
        this.start(items)
    }
    get listenedThisWeek() {
        const from = core.addDays(this.today, -6)
        return this.listens.filter((x) => x.date >= from).reduce((s, x) => s + x.minutes, 0)
    }
    async saveListening(minutes, heard) {
        const date = core.localToday()
        const sentences = parseHeard(heard).map((x) => core.newSentence({ ...x, id: 'heard-' + core.hash(x.en.toLowerCase()), kind: 'phrase', topicId: 0 }, date))
        const fresh = sentences.filter((s) => !this.sentences.some((old) => old.id === s.id))
        await this.save({ listens: [{ id: crypto.randomUUID(), date, minutes, createdAt: Date.now() }], sentences: fresh })
        this.notify(fresh.length ? `Đã ghi, thêm ${fresh.length} cụm vào câu đã lưu.` : 'Đã ghi.')
    }
}
