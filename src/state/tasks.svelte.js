import * as core from '../lib/core.js'
import * as store from '../lib/store.js'
import * as voice from '../lib/voice.js'
import { recordAudio, audioFile, askMic, mergeToWav } from '../lib/recorder.js'
import { local, copyText, emptyBars, barAt, raiseBar, canShareFile, wordId } from './shared.js'

const bundledSets = await (await fetch('content/tasks.json')).json()

export const withTasks = (Base) => class extends Base {
    // ---------- TOEIC speaking and writing ----------
    taskSets = $derived([...bundledSets, ...this.tasks.filter((t) => t.kind === 'set').map((t) => t.set)])
    doneTasks = $derived(this.tasks.filter((t) => t.kind !== 'set' && !t.discarded).sort((a, b) => b.createdAt - a.createdAt))
    task = $state(null)
    taskResult = $state(null)
    openTask(set, numbers) {
        this.task = { set, numbers, i: 0, texts: local.get('draft:' + set.id) ?? {}, seconds: 0, phase: 'ready', left: 0, bars: emptyBars(), error: '' }
        this.overlay = set.kind
    }
    taskName({ set, setId, numbers }) {
        set ??= this.taskSets.find((s) => s.id === setId)
        if (!set) return 'Bài đã làm'
        const groups = core.taskGroups(set)
        const mine = groups.filter((g) => g.numbers.some((n) => numbers.includes(n)))
        if (!mine.length) return 'Câu có hình'
        return mine.length > 1 && mine.length === groups.length ? 'Cả bộ' : mine.map((g) => g.name).join(', ')
    }
    get taskItem() {
        const { set, numbers, i } = this.task
        return { n: numbers[i], ...set.items[numbers[i]] }
    }
    writeText(n, text) {
        this.task.texts[n] = text
        local.set('draft:' + this.task.set.id, this.task.texts)
    }
    async submitWriting() {
        const { set, numbers, texts, seconds } = this.task
        const blank = numbers.filter((n) => !texts[n]?.trim()).length
        if (blank === numbers.length) return this.notify('Chưa viết gì để nộp.')
        if (blank && !(await this.ask(`Còn ${blank} câu chưa viết`, 'Nộp bây giờ thì các câu đó 0 điểm.', 'Nộp luôn', { cancel: 'Viết tiếp', danger: false }))) return
        const own = Object.fromEntries(numbers.map((n) => [n, texts[n] ?? '']))
        await this.saveTask({ set, numbers, seconds, texts: own })
        local.set('draft:' + set.id, Object.fromEntries(Object.entries(texts).filter(([n]) => !numbers.includes(+n))))
    }
    async saveTask({ id = crypto.randomUUID(), set, numbers, seconds, texts = {} }) {
        const t = { id, kind: set.kind, setId: set.id, numbers, texts, seconds, date: core.localToday(), createdAt: Date.now(), review: null }
        await this.save({ tasks: [t] })
        await this.openTaskResult(t)
    }

    async startSpeaking() {
        const task = this.task
        task.error = ''
        try {
            await askMic()
        } catch (e) {
            return (task.error = e.message)
        }
        const run = (this._speakingRun = { id: crypto.randomUUID(), saved: [] })
        const alive = () => this._speakingRun === run
        for (const [i, n] of task.numbers.entries()) {
            const item = task.set.items[n]
            const [prepare, talk] = core.speakingTimes(n)
            Object.assign(task, { i, bars: emptyBars() })
            if (n >= 8 && n <= 10 && (i === 0 || n === 8)) await this.countdown('read', 45)
            if (!alive()) return
            if (n >= 5) {
                task.phase = 'listen'
                const intro = item.intro && (i === 0 || n === 5 || n === 8) ? [item.intro] : []
                await voice.speak([...intro, item.text, ...(n === 10 ? [item.text] : [])])
                if (!alive()) return
            }
            await this.countdown('prepare', prepare)
            if (!alive()) return
            task.phase = 'talk'
            try {
                const { blob, seconds } = await this.recordAnswer(talk)
                if (!alive()) return
                await store.saveAudio(`task-${run.id}:${n}`, { blob, seconds })
                run.saved.push(n)
                task.seconds += seconds
            } catch (e) {
                this.stopSpeaking()
                return Object.assign(task, { phase: 'ready', error: e.message })
            }
        }
        this._speakingRun = null
        await this.saveTask({ id: run.id, set: task.set, numbers: task.numbers, seconds: task.seconds })
    }
    countdown(phase, seconds) {
        Object.assign(this.task, { phase, left: seconds })
        return new Promise((done) => {
            const end = () => (clearInterval(timer), done())
            const timer = setInterval(() => --this.task.left <= 0 && end(), 1000)
            this._skipCountdown = end
        })
    }
    skipPhase() {
        if (this.task.phase === 'talk') return this._stopRecorder?.()
        if (this.task.phase === 'listen') return voice.silence()
        this._skipCountdown?.()
    }
    recordAnswer(maxSeconds) {
        this.task.left = maxSeconds
        return new Promise((done, fail) =>
            recordAudio({
                maxSeconds,
                onTick: (elapsed, loudness) => {
                    this.task.left = Math.ceil(maxSeconds - elapsed)
                    raiseBar(barAt(this.task.bars, elapsed, maxSeconds), loudness)
                },
                onAutosave: () => {},
                onDone: (blob, seconds) => done({ blob, seconds }),
            }).then((stop) => (this._stopRecorder = stop), fail),
        )
    }
    stopSpeaking() {
        const run = this._speakingRun
        this._speakingRun = null
        if (!run) return
        this._skipCountdown?.()
        this._stopRecorder?.()
        for (const n of run.saved) store.deleteAudio(`task-${run.id}:${n}`)
    }

    setOf(t) {
        return this.taskSets.find((s) => s.id === t.setId)
    }
    async openTaskResult(t) {
        this.taskResult = { id: t.id, audio: {}, text: '', error: '', hasFile: false, canShare: false }
        this.overlay = 'taskResult'
        this._shareFile = null
        if (t.kind !== 'speaking') return
        const saved = await Promise.all(t.numbers.map((n) => store.getAudio(`task-${t.id}:${n}`)))
        if (this.taskResult.id !== t.id || saved.some((x) => !x)) return
        this.taskResult.audio = Object.fromEntries(saved.map((x, i) => [t.numbers[i], URL.createObjectURL(x.blob)]))
        this._shareFile = audioFile(await mergeToWav(saved.map((x) => x.blob)), 'toeic-speaking')
        Object.assign(this.taskResult, { hasFile: true, canShare: canShareFile(this._shareFile) })
    }
    get resultTask() {
        return this.tasks.find((t) => t.id === this.taskResult?.id)
    }
    async sendTask() {
        const t = this.resultTask
        // no await before share()
        const copied = copyText(core.promptReview(this.setOf(t), t.numbers, t.texts))
        if (t.kind === 'speaking') this.taskResult.canShare ? await store.share(this._shareFile) : store.download(this._shareFile)
        this.notify((await copied) ? 'Đã chép lời nhắn. Dán vào Gemini rồi gửi.' : 'Trình duyệt không cho chép.')
    }
    async pasteReview() {
        const text = await navigator.clipboard?.readText?.().catch(() => '')
        if (text) this.taskResult.text = text
        return this.saveReview()
    }
    async saveReview() {
        const t = this.resultTask
        const { missing, ...review } = core.parseReview(this.taskResult.text, t.kind, t.numbers)
        if (missing.length) return (this.taskResult.error = `Chưa đọc được phần ${missing.join(', ')}. Chép lại cả câu trả lời của Gemini. Chưa lưu gì.`)
        const fresh = review.sentences.map((x) => ({ ...x, id: wordId(x.en) })).filter((x) => !this.sentences.some((s) => s.id === x.id))
        await this.save({ tasks: [{ ...t, review }], sentences: fresh.map((x) => core.newSentence({ ...x, kind: 'phrase', topicId: 0 }, core.localToday())) })
        this.taskResult.error = ''
        this.notify(`Đã lưu điểm, thêm ${fresh.length} câu vào danh sách ôn.`)
    }
    async discardTask(t) {
        if (!(await this.ask('Bỏ lần làm này?', 'Bài làm và điểm không hiện nữa.', 'Bỏ bài'))) return
        await this.save({ tasks: [{ ...t, discarded: true }] })
        if (t.kind === 'speaking') for (const n of t.numbers) await store.deleteAudio(`task-${t.id}:${n}`)
        this.close()
    }
    crawlTasks() {
        return this.crawl('/api/tasks', async ({ sets }) => {
            await this.save({ tasks: sets.map((set) => ({ id: set.id, kind: 'set', set })) })
            return 'Đã cào đề mẫu nói và viết của ETS.'
        })
    }
}
