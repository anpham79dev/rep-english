// Trạng thái và hành động của cả web. Mọi component dùng chung một đối tượng app.
import { tick } from 'svelte'
import { MediaQuery } from 'svelte/reactivity'
import * as core from './lib/core.js'
import * as store from './lib/store.js'
import * as voice from './lib/voice.js'
import { recordAudio, audioFile, askMic, mergeToWav } from './lib/recorder.js'
import { clock, shortDate } from './lib/format.js'
import { DAYS } from './lib/labels.js'
import { CARDS, EXTRA_LESSON_NAMES, SPARE_TOPICS } from './lib/grammar.js'

const [schedule, samples, bundledSets] = await Promise.all(['schedule', 'samples', 'tasks'].map(async (name) => (await fetch(`content/${name}.json`)).json()))
const STEP_KEYS = {
    1: ['review', 'card', 'speak', 'send', 'speakAgain'],
    2: ['review', 'read', 'grammar', 'speak'],
    3: ['reviewTopic', 'speak', 'send'],
}
const local = {
    get: (k) => JSON.parse(localStorage.getItem('eg:' + k) ?? 'null'),
    set: (k, x) => localStorage.setItem('eg:' + k, JSON.stringify(x)),
}
const copyText = (text) =>
    navigator.clipboard?.writeText(text).then(() => true, () => false) ?? Promise.resolve(false)

const darkSystem = new MediaQuery('prefers-color-scheme: dark')
const emptyBars = () => Array.from({ length: 60 }, () => ({ height: 0, stuck: false }))
const barAt = (bars, seconds, maxSeconds) => bars[Math.min(59, Math.floor((seconds / maxSeconds) * 60))]
const raiseBar = (bar, loudness) => (bar.height = Math.max(bar.height, 12 + loudness * 88))
// Bảng chia sẻ của máy tính không có Gemini, nên chỉ dùng trên điện thoại.
const canShareFile = (file) => !!file && matchMedia('(pointer: coarse)').matches && !!navigator.canShare?.({ files: [file] })
const wordId = (en) => 'word-' + core.hash(en.toLowerCase())

// Những thứ giao diện không cần theo dõi
let stopRecorder = null
let shareFile = null
let skipCountdown = null
let wakeLock = null

class App {
    // ---------- Dữ liệu ----------
    // Các kho này luôn được thay cả mảng, nên không cần theo dõi từng mục bên trong.
    topics = $state.raw([])
    takes = $state.raw([])
    sentences = $state.raw([])
    questions = $state.raw([])
    tests = $state.raw([])
    tasks = $state.raw([])
    screen = $state('home')
    today = $state(core.localToday())
    ready = $state(false)
    loadError = $state('')
    toast = $state('')
    choice = $state(null)
    /** speak, review, send, step, finished, calendar, handsFree, topic, exam, examSetup, testForm, speaking, writing, taskResult hoặc guide */
    overlay = $state(null)
    stepsDone = $state({})
    inSession = $state(false)
    /** Bước đang mở trong buổi học */
    stepKey = $state(null)
    /** Cách hiển thị trên máy này: dark, size (px), folded. Chưa chọn nền thì theo máy. */
    look = $state.raw(local.get('look') ?? {})
    get isDark() {
        return this.look.dark ?? darkSystem.current
    }
    get textSize() {
        return this.look.size ?? 16
    }
    setLook(change) {
        this.look = { ...this.look, ...change }
        local.set('look', this.look)
    }
    canListen = voice.canListen
    hasVietVoice = $state(voice.hasVietVoice())

    async init() {
        try {
            Object.assign(this, await store.readAll())
            this.draft = (await store.getAudio('draft')) ?? null
        } catch (e) {
            this.loadError = e.message
            return
        }
        try {
            await this.loadPersonalExams()
        } catch (e) {
            this.notify('Chưa nạp được đề cá nhân: ' + e.message)
        }
        const choice = local.get('choice')
        if (choice?.date === this.today) this.choice = choice.what
        this.quizDraft = local.get('quizDraft')
        this.stepsDone = local.get('stepsDone') ?? {}
        this.ready = true
        if (!local.get('guideSeen') && !this.studyDays.size) this.overlay = 'guide'
        voice.onVoicesReady(() => (this.hasVietVoice = voice.hasVietVoice()))
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) return this.pauseHandsFree()
            if (!this.overlay) this.today = core.localToday()
        })
    }
    /** Service worker của bản mới đang chờ. */
    waitingUpdate = $state.raw(null)
    useUpdate() {
        navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true })
        this.waitingUpdate.postMessage('use-new')
        this.waitingUpdate = null
    }
    notify(message) {
        this.toast = message
        clearTimeout(this._toastTimer)
        this._toastTimer = setTimeout(() => (this.toast = ''), 5000)
    }
    async save(changes) {
        const byStore = $state.snapshot(changes)
        try {
            await store.save(byStore)
        } catch (e) {
            this.notify('Không lưu được: ' + e.message)
            throw e
        }
        for (const [k, items] of Object.entries(byStore)) {
            const fresh = new Map(items.map((m) => [m.id, m]))
            this[k] = [...this[k].filter((m) => !fresh.has(m.id)), ...items]
        }
    }
    goTo(screen) {
        voice.silence()
        this.screen = screen
        this.openedLesson = this.quiz = null
        scrollTo(0, 0)
    }
    close() {
        voice.silence()
        this._player?.pause()
        if (this.overlay === 'review' && this.review.step && !this.reviewCard) this.markStepDone(this.review.step)
        if (this.overlay === 'guide') local.set('guideSeen', true)
        if (this.overlay === 'exam') this.leaveExam()
        if (this.overlay === 'speaking') this.stopSpeaking()
        this.overlay = null
        this.inSession = false
        this.readingIndex = -1
        this.today = core.localToday()
    }

    // ---------- Hôm nay ----------
    spokenTakes = $derived(this.takes.filter((t) => !t.discarded).sort((a, b) => a.createdAt - b.createdAt))
    plan = $derived(core.todayPlan(schedule, this.spokenTakes, this.today, this.choice))
    get steps() {
        if (!this.plan.session) return []
        const { topicId, day } = this.plan.session
        const talk = core.targetSeconds(topicId, day) / 60
        const info = {
            review: ['Ôn câu cũ', 'Nhìn tiếng Việt, tự nói tiếng Anh, rồi lật xem đáp án.'],
            card: ['Xem ngữ pháp', 'Đọc một lượt để lát nữa dùng khi nói.'],
            speak: [`Nói ${talk} phút`, { 1: 'Quên từ nào thì nói từ đó bằng tiếng Việt, đừng dừng lại.', 2: 'Nói lại đề này, không nhìn bài. Quên từ thì bấm nút Bí.', 3: 'Nói hết giờ, không nhìn bài. Cố bí ít hơn ngày đầu.' }[day]],
            send: ['Nhờ Gemini sửa', 'Gửi bản ghi cho Gemini rồi dán câu trả lời về đây.'],
            speakAgain: ['Nói lại', this.todayTake?.sentences?.length ? 'Nói lại đề này bằng các câu vừa sửa. Chỉ để luyện, không lưu.' : 'Nói lại đề này một lần nữa. Chỉ để luyện, không lưu.'],
            read: ['Đọc bài mẫu', 'Đọc to cả bài, trả lời 2 câu hỏi rồi xem từ mới. Bấm vào câu nào thì máy đọc câu đó.'],
            grammar: ['Luyện 4 câu ngữ pháp', 'Nhìn tiếng Việt, tự nói tiếng Anh, rồi lật xem đáp án.'],
            reviewTopic: ['Ôn câu của đề', 'Xem lại các câu đã sửa trước khi nói lần cuối.'],
        }
        return schedule.steps[day].map((name, i) => {
            const key = STEP_KEYS[day][i]
            return { key, name: info[key][0], hint: info[key][1], minutes: key === 'speak' ? talk : Number(name.match(/(\d+) phút$/)[1]) }
        }).filter((b) => b.key !== 'review' || this.hasReviewToday)
    }
    /** Chưa có câu nào để ôn thì buổi học không có bước ôn. Ôn xong rồi vẫn giữ bước đó để số bước không nhảy. */
    get hasReviewToday() {
        return this.dueToday.length > 0 || this.sentences.some((s) => s.reviewedOn === this.today)
    }
    get todayTake() {
        const { topicId, day } = this.plan.session ?? {}
        return this.spokenTakes.filter((t) => t.date === this.today && t.topicId === topicId && t.kind === day).at(-1)
    }
    isStepDone(step) {
        return this.stepsToday.keys.includes(step) || this.isStepFulfilled(step)
    }
    /** Bước đã bỏ qua: buổi học đi tiếp được, nhưng danh sách không được ghi là đã xong. */
    isSkipped(step) {
        return !!this.stepsToday.skipped?.includes(step) && !this.isStepFulfilled(step)
    }
    isStepFulfilled(step) {
        if (step === 'review') return !this.dueToday.length
        if (step === 'speak') return !!this.todayTake
        if (step === 'send') return this.todayTake?.stuckCount != null
        return false
    }
    // Bước nào đã xong chỉ cần nhớ trong ngày, nên để ở localStorage, không vào bản sao.
    get stepsKey() {
        return [this.today, this.plan.session?.topicId, this.plan.session?.day].join(' ')
    }
    get stepsToday() {
        return this.stepsDone.key === this.stepsKey ? this.stepsDone : { keys: [] }
    }
    /** Bước nên làm tiếp, null là đã xong cả buổi. */
    get nextStep() {
        return this.steps[core.nextStepIndex(this.steps.map((b) => this.isStepDone(b.key)))] ?? null
    }
    markStepDone(step, skipped = false) {
        const { keys, skipped: old = [] } = this.stepsToday
        const others = old.filter((x) => x !== step)
        this.stepsDone = { key: this.stepsKey, keys: [...new Set([...keys, step])], skipped: skipped ? [...others, step] : others }
        local.set('stepsDone', this.stepsDone)
    }

    // Buổi học: mỗi bước là một lớp phủ, xong bước này thì tự mở bước sau.
    get minutesLeft() {
        return core.sum(this.steps, (b) => (this.isStepDone(b.key) ? 0 : b.minutes))
    }
    get currentStep() {
        return this.steps.find((b) => b.key === this.stepKey)
    }
    get stepNumber() {
        return this.steps.findIndex((b) => b.key === this.stepKey) + 1
    }
    get canSkip() {
        if (this.overlay === 'step' || this.stepKey === 'speak' || this.isRecording) return false
        return this.overlay !== 'review' || !!this.reviewCard
    }
    async skipStep() {
        if (this.stepKey === 'send') {
            const loss = this.todayTake.kind === 1 ? 'Bạn sẽ chưa có câu sửa để ôn, và mai đọc bài mẫu có sẵn thay cho bài Gemini viết riêng.' : 'Chưa có số chỗ bí thì chưa biết đề này đạt hay không.'
            if (!(await this.ask('Để phần Gemini lại sau?', loss + ' Bạn gửi sau được ở màn Hôm nay.', 'Để sau', { cancel: 'Làm luôn', danger: false }))) return
        }
        this.markStepDone(this.stepKey, true)
        this.goToNextStep()
    }
    startSession(step = this.nextStep?.key) {
        this.inSession = true
        this.runStep(step)
    }
    runStep(step) {
        const { topicId, day } = this.plan.session
        const sentences = this.sentencesOf(topicId)
        if (step === 'send' && !this.todayTake) step = 'speak'
        voice.silence()
        this.stepKey = step
        this.readingIndex = -1
        if (step === 'review' && this.dueToday.length) this.openReview(this.dueToday, true, step)
        else if (step === 'speak' && !this.todayTake) this.openSpeak(topicId, day)
        else if (step === 'send' && this.todayTake.stuckCount == null) this.openSend(this.todayTake)
        else if (step === 'speakAgain') this.openSpeak(topicId, day, { persist: false })
        else if (step === 'grammar') this.openGrammarDrill(topicId, step)
        else if (step === 'reviewTopic' && sentences.length) this.openReview(sentences, false, step)
        else this.overlay = 'step'
        tick().then(() => document.querySelector('.overlay')?.scrollTo(0, 0))
    }
    finishStep(step = this.stepKey) {
        this.markStepDone(step)
        this.goToNextStep()
    }
    goToNextStep() {
        voice.silence()
        if (this.nextStep) return this.runStep(this.nextStep.key)
        this.overlay = 'finished'
    }
    /** Buổi sẽ học lần sau, để màn hình cuối buổi nói trước. */
    get upcomingSession() {
        return core.remainingSessions(schedule, this.spokenTakes)[0] ?? null
    }
    /** Lần nói ngày 1 hoặc 3 gần nhất chưa dán kết quả, không tính buổi đang mở. */
    get awaitingFeedback() {
        return this.spokenTakes.filter((t) => [1, 3].includes(t.kind) && t.stuckCount == null && t.date < this.today).at(-1)
    }
    get recheck() {
        const done = this.spokenTakes.filter((t) => t.date === this.today && t.kind === 'recheck').at(-1)
        if (this.plan.kind === 'gate' || this.plan.kind === 'notStarted') return null
        if (done) return { topicId: done.topicId, done }
        if (this.plan.session?.day !== 2 && core.remainingSessions(schedule, this.spokenTakes).length) return null
        const passedDates = Object.fromEntries(this.allTopics.filter((t) => t.passedOn).map((t) => [t.id, t.passedOn]))
        const topicId = core.topicToRecheck(this.spokenTakes, passedDates, this.today)
        return topicId ? { topicId } : null
    }
    get streak() {
        return core.weekStreak([...this.studyDays.keys()], this.today, schedule)
    }
    get week() {
        const monday = core.mondayOf(this.today)
        return ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((weekday, i) => {
            const date = core.addDays(monday, i)
            const studied = this.studyDays.get(date) ?? new Set()
            const count = ['read', 'speak', 'write'].filter((x) => studied.has(x)).length
            const status = count === 3 ? 'full' : studied.size ? 'partial' : date < this.today ? 'missed' : date > this.today ? 'upcoming' : 'waiting'
            return { weekday, date, count, status }
        })
    }
    get gate() {
        return core.gateStats(schedule, this.spokenTakes, this.sentences.filter((s) => s.kind === 'grammar'), this.today)
    }
    get gate3Topics() {
        return core.pickTopics(this.today).map((topicId) => ({ topicId, take: this.gate.spoken.find((t) => t.topicId === topicId) }))
    }
    get isGate2() {
        return this.today < '2027-02-01'
    }
    get justPassed() {
        return this.allTopics.find((d) => d.passedOn === this.today)
    }
    get backupDue() {
        const since = local.get('lastBackup') ?? this.spokenTakes[0]?.createdAt ?? this.activeTests[0]?.createdAt
        return this.screen && since && Date.now() - since > 6.5 * 864e5
    }
    studyNow(what = true) {
        this.choice = what
        local.set('choice', { date: this.today, what })
        if (this.plan.kind === 'session') this.startSession()
    }
    calendarDays = $state.raw([])
    openCalendar() {
        this.calendarDays = core.buildCalendar(schedule, this.spokenTakes, this.today)
        this.overlay = 'calendar'
    }

    // ---------- Đề ----------
    /** Bản để lưu, không kèm bài mẫu có sẵn. */
    savedTopic(id) {
        const t = this.topics.find((x) => x.id === id)
        return { id, name: schedule.topicNames[id], en: CARDS[id - 1].en, ...t }
    }
    /** Bản để hiện: chưa có bài Gemini viết thì dùng bài mẫu có sẵn. */
    topicOf(id) {
        const t = this.savedTopic(id)
        if (t.passage) return t
        const { passage, questions, words } = samples.topics[id]
        return { ...t, passage, questions, words, isSample: true }
    }
    /** Câu hỏi gợi ý và mẫu mở đầu câu. Đề thay thế không có mẫu mở đầu riêng. */
    hintsOf(id) {
        const spare = samples.spareHints[this.savedTopic(id).name]
        return spare ? { questions: spare, starters: [] } : { questions: samples.topics[id].hints, starters: samples.topics[id].starters }
    }
    daysOf(id) {
        return core.spokenDays(this.spokenTakes, id)
    }
    stuckLabel(d) {
        if (d.first == null && d.last == null) return ''
        return d.first == null || d.first === d.last ? `Bí ${d.last} chỗ` : `Lần đầu bí ${d.first}, giờ bí ${d.last}`
    }
    progressOf(id) {
        return core.topicProgress(this.spokenTakes, id)
    }
    allTopics = $derived(Array.from({ length: 15 }, (_, i) => ({ ...this.topicOf(i + 1), ...this.progressOf(i + 1) })))
    openTopicId = $state(null)
    openTopic(id) {
        this.openTopicId = id
        this.overlay = 'topic'
    }
    get passedCount() {
        return this.allTopics.filter((d) => d.status === 'passed').length
    }
    /** Các lần nói của một đề, để thấy số chỗ bí giảm dần. */
    historyOf(topicId) {
        return this.spokenTakes.filter((t) => t.topicId === topicId).map((t) => ({
            id: t.id, label: t.kind === 'recheck' ? 'Kiểm lại' : 'Ngày ' + t.kind, date: shortDate(t.date), length: clock(t.seconds),
            stuck: t.stuckCount == null ? 'chưa sửa' : `bí ${t.stuckCount} chỗ`,
        }))
    }
    async swapTopic(id, name) {
        const fresh = SPARE_TOPICS.find((d) => d[0] === name)
        await this.save({ topics: [{ ...this.savedTopic(id), name: name || schedule.topicNames[id], en: fresh?.[1] ?? CARDS[id - 1].en }] })
    }
    async playTake(topicId, fromFirst) {
        const takes = this.spokenTakes.filter((t) => t.topicId === topicId)
        for (const t of fromFirst ? takes : takes.reverse()) {
            const audio = await store.getAudio(t.id)
            if (!audio) continue
            return this.play(URL.createObjectURL(audio.blob))
        }
        this.notify('Máy này không có bản ghi của đề này.')
    }

    // ---------- Nói và ghi âm ----------
    recording = $state(null)
    draft = $state.raw(null)
    /** persist = false là chỉ luyện, trial là nói thử ngoài buổi học: cả hai đều không lưu gì. */
    openSpeak(topicId, kind, { persist = true, trial = false } = {}) {
        this.recording = { topicId, kind, persist, trial, playback: null, maxSeconds: core.targetSeconds(topicId, kind), seconds: 0, stuckCount: 0, stuckAt: [], active: false, error: '', bars: emptyBars() }
        this.overlay = 'speak'
        voice.silence()
    }
    async startRecording() {
        const n = this.recording
        n.error = ''
        Object.assign(n, { stuckCount: 0, stuckAt: [], seconds: 0, playback: null, bars: emptyBars() })
        this._player?.pause()
        navigator.storage?.persist?.()
        const { topicId, kind } = n
        try {
            stopRecorder = await recordAudio({
                maxSeconds: n.maxSeconds,
                onTick: (elapsed, loudness) => {
                    this.recording.seconds = Math.floor(elapsed)
                    raiseBar(barAt(this.recording.bars, elapsed, n.maxSeconds), loudness)
                },
                onAutosave: (blob, seconds) => n.persist && store.saveAudio('draft', { blob, seconds, topicId, kind, stuckCount: this.recording.stuckCount, stuckAt: [...this.recording.stuckAt], date: this.today }).catch(() => {}),
                onDone: (blob, seconds) => this.onRecorded(blob, seconds),
            })
            this.recording.active = true
        } catch (e) {
            this.recording.error = e.message
        }
    }
    stopRecording() {
        stopRecorder?.()
    }
    markStuck() {
        const n = this.recording
        n.stuckCount++
        n.stuckAt.push(n.seconds)
        barAt(n.bars, n.seconds, n.maxSeconds).stuck = true
    }
    async onRecorded(blob, seconds) {
        const { topicId, kind, persist, trial, maxSeconds, stuckCount, stuckAt } = this.recording
        this.recording.active = false
        if ((persist || trial) && seconds < 5) return (this.recording.error = 'Mới nói chưa tới 5 giây nên không lưu. Thử lại nhé.')
        if (trial) return (this.recording.playback = URL.createObjectURL(blob))
        // Chọn nói lại thì bản nháp vẫn còn trong kho cho tới lần ghi sau.
        if (persist && core.isTooShort(seconds, maxSeconds)) {
            const accepted = await this.ask(`Mới nói ${clock(seconds)} trên ${clock(maxSeconds)}`, 'Tính lần này thì buổi hôm nay coi như đã nói xong.', 'Tính lần này', { cancel: 'Nói lại', danger: false })
            if (!accepted) return Object.assign(this.recording, { seconds: 0, bars: emptyBars() })
        }
        const t = persist && (await this.saveTake({ blob, seconds, topicId, kind, stuckCount, stuckAt: [...stuckAt], date: this.today }))
        if (!persist) return this.finishStep('speakAgain')
        if (this.inSession) return this.goToNextStep()
        this.overlay = null
        if (t.stuckCount == null) this.openSend(t)
    }
    async saveTake({ blob, seconds, topicId, kind, stuckCount, stuckAt, date }) {
        const selfCounted = kind === 2 || kind === 'recheck'
        const listenScore = kind === 2 && this.topicOf(topicId).listenAnswers ? this.topicOf(topicId).listenAnswers.filter(Boolean).length : null
        const t = {
            id: crypto.randomUUID(), topicId, kind, date, createdAt: Date.now(),
            seconds: Math.round(seconds), stuckCount: selfCounted ? stuckCount : null, listenScore, ...(selfCounted && stuckAt && { stuckAt }),
        }
        // Giữ ghi âm trước, để lỡ lỗi giữa chừng thì vẫn còn bản nháp.
        await store.saveAudio(t.id, { blob, seconds })
        await this.save({ takes: [t] })
        await store.deleteAudio('draft')
        this.draft = null
        // Mỗi đề chỉ giữ bản đầu và bản cuối.
        for (const old of this.spokenTakes.filter((x) => x.topicId === topicId).slice(1, -1)) await store.deleteAudio(old.id)
        if (kind === 2) await this.addSentences(topicId)
        if (kind === 'recheck') this.celebrateIfPassed(topicId)
        return t
    }
    play(url) {
        voice.silence()
        this._player?.pause()
        this._player = new Audio(url)
        return this._player.play()
    }
    async resolveDraft(keep) {
        if (keep) await this.saveTake(this.draft)
        else await store.deleteAudio('draft')
        this.draft = null
    }
    async discardTake(t) {
        if (!(await this.ask('Bỏ lần nói này?', 'Bản ghi bị xoá và buổi học tính là chưa nói.', 'Bỏ lần nói'))) return
        await this.save({ takes: [{ ...t, discarded: true }] })
        await store.deleteAudio(t.id)
        if (this.inSession) this.runStep('speak')
    }

    // ---------- Gemini ----------
    feedback = $state(null)
    async openSend(t) {
        this.feedback = { take: t, text: '', error: '', ideas: '', hasFile: false, canShare: false, phase: 1, saved: null }
        this.overlay = 'send'
        // Chuẩn bị file từ trước: trình duyệt chỉ cho chia sẻ ngay lúc bấm.
        const audio = await store.getAudio(t.id)
        shareFile = audio && audioFile(audio.blob, `topic-${t.topicId}-day-${t.kind}`)
        Object.assign(this.feedback, { hasFile: !!shareFile, canShare: canShareFile(shareFile) })
    }
    feedbackPrompt(typed) {
        const { topicId, kind } = this.feedback.take
        return core.promptFeedback(CARDS[topicId - 1].focus, kind === 1, typed)
    }
    async sendToGemini() {
        // Không await trước share(), nếu không trình duyệt coi như không còn trong lần bấm.
        const copied = copyText(this.feedbackPrompt())
        const outcome = this.feedback.canShare ? await store.share(shareFile) : store.download(shareFile)
        if (outcome === 'cancelled') return
        this.feedback.phase = 2
        this.notify((await copied) ? 'Đã chép lời nhắn. Dán vào Gemini rồi gửi.' : 'Chưa chép được lời nhắn. Bấm Chép lại lời nhắn.')
    }
    async copyPrompt(text) {
        this.notify((await copyText(text)) ? 'Đã chép lời nhắn.' : 'Trình duyệt không cho chép.')
    }
    copyTypedPrompt() {
        const ideas = this.feedback.ideas.split('\n').map((s) => s.trim()).filter(Boolean)
        if (!ideas.length) return this.notify('Gõ ít nhất một chỗ bí.')
        this.copyPrompt(this.feedbackPrompt({ topic: this.topicOf(this.feedback.take.topicId).en, ideas }))
        this.feedback.phase = 2
    }
    async pasteFeedback() {
        const text = await navigator.clipboard?.readText?.().catch(() => '')
        if (text) this.feedback.text = text
        if (!this.feedback.text.trim()) return (this.feedback.error = 'Chưa có gì để đọc. Dán câu trả lời vào ô bên dưới rồi bấm Lưu.')
        await this.saveFeedback()
    }
    async saveFeedback() {
        const t = this.feedback.take
        const parsed = core.parseFeedback(this.feedback.text, t.kind === 1)
        if (parsed.missing.length) {
            this.feedback.error = `Chưa đọc được phần ${parsed.missing.join(', ')}. Sửa trong ô bên dưới hoặc chép lại từ Gemini. Chưa lưu gì.`
            return
        }
        const fresh = { ...t, stuckCount: parsed.stuckCount, transcript: parsed.transcript, mistakes: parsed.mistakes.slice(0, 2), sentences: parsed.sentences }
        const byStore = { takes: [fresh] }
        if (t.kind === 1) byStore.topics = [{ ...this.savedTopic(t.topicId), passage: parsed.passage, questions: parsed.questions, words: parsed.words.slice(0, 4), stuckSentences: parsed.sentences.slice(0, 4), listenAnswers: null }]
        await this.save(byStore)
        if (t.kind === 1) await this.addSentences(t.topicId, true)
        // Cho xem câu sửa ngay, rồi mới sang bước sau.
        this.feedback.saved = fresh
        this.overlay = 'step'
        if (!this.inSession) this.stepKey = 'send'
        this.celebrateIfPassed(t.topicId)
    }
    confetti = $state(false)
    celebrateIfPassed(topicId) {
        if (this.progressOf(topicId).passedOn !== this.today) return
        this.confetti = true
        setTimeout(() => (this.confetti = false), 3500)
    }

    // ---------- Câu ----------
    query = $state('')
    /** Chỗ bí vào khi dán kết quả ngày 1, ngữ pháp và từ mới vào khi xong ngày 2. */
    async addSentences(topicId, replace = false) {
        const t = this.topicOf(topicId)
        const items = (t.stuckSentences ?? []).map((x, i) => ({ ...x, id: `${topicId}-gap-${i}`, kind: 'stuck' }))
        if (this.spokenTakes.some((x) => x.topicId === topicId && x.kind === 2)) {
            CARDS[topicId - 1].examples.forEach(([vi, en], i) => items.push({ id: `${topicId}-grammar-${i}`, kind: 'grammar', vi, en }))
            t.words?.forEach((x, i) => items.push({ ...x, id: `${topicId}-word-${i}`, kind: 'word' }))
        }
        const fresh = items.filter((x) => {
            const old = this.sentences.find((s) => s.id === x.id)
            return !old || (replace && !old.reviewCount)
        })
        await this.save({ sentences: fresh.map((x) => core.newSentence({ ...x, topicId }, core.localToday())) })
    }
    dueToday = $derived(core.dueSentences(this.sentences, this.today))
    get foundSentences() {
        const q = this.query.toLowerCase().trim()
        return this.sentences
            .filter((s) => !q || (s.vi + ' ' + s.en).toLowerCase().includes(q))
            .sort((a, b) => a.hidden - b.hidden || b.topicId - a.topicId || (a.id < b.id ? -1 : 1))
    }
    sentencesOf(topicId) {
        return this.sentences.filter((s) => s.topicId === topicId && !s.hidden)
    }
    dueLabel(s) {
        if (s.hidden) return 'Đang ẩn'
        return s.dueDate ? `Ôn ngày ${shortDate(s.dueDate)}` : 'Đã thuộc'
    }
    updateSentence(s, o) {
        return this.save({ sentences: [{ ...s, ...o }] })
    }
    speakSentence(en) {
        return voice.speak([en])
    }

    // Lật thẻ. graded = false là chỉ luyện, không đổi lịch ôn.
    review = $state(null)
    openReview(sentences, graded, step) {
        this.review = { step, cards: sentences.map((s) => ({ ...s })), i: 0, flipped: false, graded, heard: null, listening: false, error: '' }
        this.overlay = 'review'
    }
    openGrammarDrill(id, step) {
        this.openReview(this.cardOf(id).examples.map(([vi, en]) => ({ vi, en, topicId: Math.min(id, 15) })), false, step)
    }
    get savedTake() {
        return this.inSession ? this.todayTake : this.feedback?.saved
    }
    get reviewCard() {
        return this.review?.cards[this.review.i]
    }
    async gradeCard(correct) {
        const s = this.sentences.find((x) => x.id === this.reviewCard.id)
        await this.save({ sentences: [core.gradeSentence(s, correct, this.today)] })
        this.nextCard()
    }
    flipCard() {
        this.review.flipped = true
        this.speakSentence(this.reviewCard.en)
    }
    nextCard() {
        voice.silence()
        Object.assign(this.review, { i: this.review.i + 1, flipped: false, heard: null, error: '' })
    }
    async trySpeaking() {
        const review = this.review
        review.listening = true
        review.error = ''
        try {
            review.heard = core.compareWords(this.reviewCard.en, await voice.listen())
            review.flipped = true
        } catch (e) {
            review.error = e.message
        }
        review.listening = false
    }

    // ---------- Rảnh tay ----------
    handsFree = $state(null)
    get handsFreeSentences() {
        const due = this.dueToday
        const more = this.plan.session ? this.sentencesOf(this.plan.session.topicId).filter((s) => !due.includes(s)) : []
        return [...due, ...more]
    }
    async startHandsFree(from = 0) {
        if (!from) this.handsFree = { items: this.handsFreeSentences.map((s) => ({ vi: s.vi, en: s.en, topicId: s.topicId })), i: 0, revealed: false, playing: true }
        this.overlay = 'handsFree'
        this.handsFree.playing = true
        wakeLock = await navigator.wakeLock?.request('screen').catch(() => null)
        const finished = await voice.handsFree(this.handsFree.items, from, (i, revealed) => {
            if (i != null) this.handsFree.i = i
            this.handsFree.revealed = revealed
        })
        if (finished) this.pauseHandsFree()
    }
    pauseHandsFree() {
        if (!this.handsFree?.playing) return
        this.handsFree.playing = false
        voice.silence()
        wakeLock?.release()
    }

    // ---------- Bài mẫu ----------
    readingIndex = $state(-1)
    passageOf(topicId) {
        return core.splitSentences(this.topicOf(topicId).passage ?? '')
    }
    playPassage(topicId, from = 0) {
        return voice.speak(this.passageOf(topicId), { from, onRead: (i) => (this.readingIndex = i) })
    }
    stopPassage() {
        voice.silence()
        this.readingIndex = -1
    }
    async gradeReading(topicId, i, correct) {
        const answers = [...(this.topicOf(topicId).listenAnswers ?? [])]
        answers[i] = correct
        const byStore = { topics: [{ ...this.savedTopic(topicId), listenAnswers: answers }] }
        const t = this.todayTake
        if (t?.kind === 2) byStore.takes = [{ ...t, listenScore: answers.filter(Boolean).length }]
        await this.save(byStore)
    }

    // ---------- Đề đọc ----------
    /** Gồm cả đề chỉ có phần nghe, để ngày đã học và thống kê cũ vẫn còn. */
    keptTests = $derived(this.tests.filter((t) => !t.discarded))
    activeTests = $derived(this.keptTests.filter((t) => core.blocksOf(t).length).sort((a, b) => a.createdAt - b.createdAt))
    studyDays = $derived(core.studyDays(this.spokenTakes, this.keptTests, this.doneTasks))
    /** Ba việc của hôm nay, mỗi kĩ năng một việc. */
    get skills() {
        const today = this.studyDays.get(this.today) ?? new Set()
        const reading = core.nextBlock(this.activeTests, 'read')
        const [emptyTitle, emptyNote] = this.activeTests.length ? ['Đã làm hết đề', 'Thêm đề mới, hoặc làm lại phần sai nhiều.'] : ['Chưa có đề', 'Thêm đề ETS để bắt đầu.']
        const read = { key: 'read', name: 'Đọc', icon: 'book-open', done: today.has('read') }
        const session = this.plan.session ?? this.upcomingSession
        const writing = core.nextTask(this.taskSets, this.doneTasks, 'writing')
        const write = { key: 'write', name: 'Viết', icon: 'pencil', done: today.has('write') }
        const speak = { key: 'speak', name: 'Nói', icon: 'mic', done: today.has('speak') && !(this.plan.session && this.nextStep) }
        return [
            reading
                ? { ...read, title: reading.block.name, note: `${reading.test.name}, ${reading.block.numbers.length} câu`, minutes: reading.block.minutes, action: 'Làm bài', run: () => this.openExam(reading.test, reading.block) }
                : { ...read, title: emptyTitle, note: emptyNote, action: 'Mở Luyện đề', run: () => this.goTo('exams') },
            session
                ? { ...speak, title: this.topicOf(session.topicId).name, note: `Đề ${session.topicId}, ngày ${session.day}: ${DAYS[session.day - 1][0].toLowerCase()}`, minutes: this.plan.session && !speak.done ? this.minutesLeft : null, action: today.has('speak') ? 'Học tiếp' : 'Bắt đầu nói', run: () => (this.plan.session && this.nextStep ? this.startSession() : this.studyNow()) }
                : { ...speak, title: 'Đã học hết 15 đề', note: 'Nói lại đề nào còn bí nhiều.', action: 'Mở 15 đề', run: () => this.goTo('topics') },
            writing
                ? { ...write, title: writing.group.name, note: `${writing.set.name}, ${writing.group.numbers.length} câu`, minutes: writing.group.minutes, action: 'Viết bài', run: () => this.openTask(writing.set, writing.group.numbers) }
                : { ...write, title: 'Đã viết hết các bộ', note: 'Viết lại bài điểm thấp.', action: 'Mở phần Viết', run: () => this.openExamTab('writing') },
        ]
    }
    blocksOf(test) {
        return core.blocksOf(test).map((b) => {
            const graded = test.done[b.key] ? core.gradeBlock(test, b) : null
            return { ...b, graded, right: graded?.filter((x) => x.right).length, hasKey: b.numbers.some((n) => test.key[n]) }
        })
    }
    exam = $state(null)
    examTab = $state('reading')
    openExamTab(tab) {
        this.examTab = tab
        this.goTo('exams')
    }
    examSetup = $state(null)
    /** Trang của một đề: chọn phần, chọn thời gian, xem điểm từng phần. */
    openExamSetup(test) {
        const next = core.blocksOf(test).find((b) => !test.done[b.key])
        this.examSetup = { testId: test.id, picked: next ? [next.key] : [], minutes: '', real: false }
        this.overlay = 'examSetup'
    }
    async startExam() {
        const { testId, picked, minutes, real } = this.examSetup
        let test = this.tests.find((t) => t.id === testId)
        const blocks = core.blocksOf(test).filter((b) => real || picked.includes(b.key))
        if (!blocks.length) return this.notify('Chọn ít nhất một phần.')
        const again = blocks.filter((b) => test.done[b.key])
        if (again.length && !(await this.ask(`Làm lại ${again.length} phần đã nộp?`, 'Kết quả cũ vẫn tính trong thống kê.', 'Làm lại', { cancel: 'Thôi', danger: false }))) return
        for (const b of again) test = core.restartBlock(test, b)
        if (again.length) await this.save({ tests: [test] })
        this.openExam(test, blocks, { real, limit: real ? core.minutesOf(blocks) : Number(minutes) || null })
    }
    /** Bộ câu sai để làm lại. Chỉ luyện, không ghi vào kết quả. */
    retryWrong() {
        const { block } = this.exam
        const numbers = this.examWrong
        const test = this.examTest
        this.leaveExam()
        this.openExam(test, { ...block, key: 'retry', name: 'Làm lại câu sai', numbers, minutes: Math.max(1, Math.round((block.minutes * numbers.length) / block.numbers.length)) }, { retry: true })
    }
    async openExam(test, blocks, { real = false, limit = null, retry = false } = {}) {
        blocks = [blocks].flat()
        const block = core.mergeBlocks(blocks)
        const pdf = await store.getAudio(test.id + ':pdf')
        const seconds = retry ? 0 : (test.spent?.[block.key] ?? 0)
        this.exam = { testId: test.id, block, blocks, real, limit, retry, submitted: false, startedAt: seconds, seconds, answers: retry ? {} : { ...test.answers }, pdf: pdf ? URL.createObjectURL(pdf) : null }
        this.overlay = 'exam'
    }
    get examTest() {
        return this.tests.find((t) => t.id === this.exam?.testId)
    }
    get examGraded() {
        const { block, retry, submitted, answers } = this.exam
        if (retry) return submitted ? core.gradeBlock(this.examTest, block, answers) : null
        return block.keys.every((k) => this.examTest?.done[k]) ? core.gradeBlock(this.examTest, block) : null
    }
    /** Số của các câu làm sai */
    get examWrong() {
        return (this.examGraded ?? []).filter((x) => x.answer && !x.right).map((x) => x.n)
    }
    get examSeconds() {
        const { block, retry, seconds } = this.exam
        return this.examGraded && !retry ? core.sum(block.keys, (k) => this.examTest.done[k].seconds) : seconds
    }
    changeTest(change) {
        return this.save({ tests: [{ ...this.examTest, ...change }] })
    }
    saveExam(extra) {
        const { block, answers, seconds, retry } = this.exam
        if (!retry) return this.changeTest({ answers: { ...answers }, spent: { ...this.examTest.spent, [block.key]: seconds }, ...extra })
    }
    pickAnswer(n, letter) {
        this.exam.answers[n] = letter
        return this.saveExam()
    }
    /** Đánh dấu một câu để xem lại trước khi nộp. */
    toggleFlag(n) {
        const { [n]: old, ...flags } = this.examTest.flags ?? {}
        return this.changeTest({ flags: old ? flags : { ...flags, [n]: true } })
    }
    // Tô và ghi chú trong bài. mark: { id, where, start, end, text, note }
    saveMark(mark) {
        const others = (this.examTest.marks ?? []).filter((m) => m.id !== mark.id)
        return this.changeTest({ marks: [...others, { ...mark, id: mark.id ?? crypto.randomUUID() }] })
    }
    removeMark(id) {
        return this.changeTest({ marks: this.examTest.marks.filter((m) => m.id !== id) })
    }
    /** Lưu từ hoặc cụm từ gặp trong bài vào danh sách ôn. */
    async saveWord(en, vi) {
        const id = wordId(en)
        const old = this.sentences.find((s) => s.id === id)
        await this.save({ sentences: [old ? { ...old, vi, hidden: false } : core.newSentence({ id, kind: 'phrase', topicId: 0, vi, en }, core.localToday())] })
        this.notify('Đã lưu, mai app nhắc ôn.')
    }
    copyQuestion(n) {
        const x = this.examTest.items[n]
        this.copyPrompt(core.promptExplain(x, this.examTest.key[n], this.exam.answers[n]))
    }
    async submitExam(timeUp = false) {
        const { block, blocks, answers, seconds, retry } = this.exam
        const blank = block.numbers.filter((n) => !answers[n]).length
        if (!timeUp && blank && !(await this.ask(`Còn ${blank} câu chưa chọn`, 'Nộp bây giờ thì các câu đó tính là sai.', 'Nộp luôn', { cancel: 'Làm tiếp', danger: false }))) return
        voice.silence()
        if (timeUp) this.notify('Hết giờ, app đã nộp bài.')
        if (retry) return (this.exam.submitted = true)
        await this.saveExam({ done: { ...this.examTest.done, ...core.doneTimes(blocks, core.localToday(), seconds) } })
    }
    leaveExam() {
        if (!this.examGraded) this.saveExam()
        if (this.exam.pdf) URL.revokeObjectURL(this.exam.pdf)
    }
    testForm = $state(null)
    openTestForm(test) {
        this.testForm = { id: test?.id, name: test?.name ?? '', key: Object.entries(test?.key ?? {}).map(([n, x]) => `${n}. ${x}`).join('  '), first: 1, error: '' }
        this.overlay = 'testForm'
    }
    async saveTestForm(pdf) {
        const { id, name, key: text, first } = this.testForm
        const key = core.parseKey(text, first)
        if (text.trim() && !Object.keys(key).length) return (this.testForm.error = 'Không đọc được đáp án. Dán dạng “101. A 102. B”, hoặc chỉ một dãy chữ.')
        const old = this.tests.find((t) => t.id === id) ?? { id: crypto.randomUUID(), createdAt: Date.now(), answers: {}, done: {} }
        try {
            if (pdf) await store.saveAudio(old.id + ':pdf', pdf)
            await this.save({ tests: [{ ...old, name: name.trim() || 'Đề chưa đặt tên', key }] })
        } catch (e) {
            return (this.testForm.error = 'Không lưu được file: ' + e.message)
        }
        this.close()
        this.notify(Object.keys(key).length ? `Đã lưu đề, có ${Object.keys(key).length} đáp án.` : 'Đã lưu đề. Chưa có đáp án nên chưa chấm được.')
    }
    async discardTest(test) {
        if (!(await this.ask(`Bỏ ${test.name}?`, 'File PDF bị xoá, kết quả của đề này không tính vào thống kê nữa.', 'Bỏ đề'))) return
        await this.save({ tests: [{ ...test, discarded: true }] })
        for (const kind of [':audio', ':pdf']) await store.deleteAudio(test.id + kind)
        this.close()
    }
    crawling = $state(false)
    async loadPersonalExams() {
        if (!import.meta.env.DEV && import.meta.env.MODE !== 'personal') return
        const catalogs = import.meta.glob('../tools/crawler/raw/exams.json', { query: '?url', import: 'default' })
        const load = Object.values(catalogs)[0]
        if (!load) return
        const url = await load()
        if (import.meta.env.PROD && local.get('examCatalog') === url && this.tests.length) return
        // Vite serves the same URL after a sync. Revalidate it before downloading the full catalog.
        const etag = import.meta.env.DEV && this.tests.some((test) => test.personalCatalog) && local.get('examCatalogETag')
        const response = await fetch(url, { cache: 'no-store', headers: etag ? { 'If-None-Match': etag } : {} })
        if (response.status === 304) return
        if (!response.ok) throw new Error('Không tải được kho đề.')
        const tests = await response.json()
        const added = []
        for (const test of tests) {
            const old = this.tests.find((t) => t.id === test.id)
            const version = test.catalogVersion ?? 1
            if (old?.discarded || old?.personalCatalog === version) continue
            const { items, script } = core.textOnly(test)
            if (test.id === 'ets-sample' && !(await store.getAudio(test.id + ':pdf'))) {
                const files = import.meta.glob('../tools/crawler/raw/exam-ets-sample.pdf', { query: '?url', import: 'default' })
                const response = await fetch(await Object.values(files)[0]())
                if (!response.ok) throw new Error('Không tải được PDF đề mẫu ETS.')
                await store.saveAudio(test.id + ':pdf', new File([await response.blob()], 'ets-sample.pdf', { type: 'application/pdf' }))
            }
            added.push({ createdAt: Date.now() + added.length, done: {}, answers: {}, ...test, ...old, key: { ...test.key, ...old?.key }, items, script, pages: test.pages, personalCatalog: version })
        }
        if (added.length) await this.save({ tests: added })
        if (import.meta.env.DEV) local.set('examCatalogETag', response.headers.get('etag'))
        if (import.meta.env.PROD) local.set('examCatalog', url)
    }
    /** Chỉ chạy được với npm run dev. Thứ cào về chỉ nằm trong trình duyệt này. */
    async crawl(path, keep) {
        this.crawling = true
        try {
            const r = await fetch(path, { method: 'POST', headers: { 'x-englishgym': '1' } })
            if (!r.ok) throw new Error(await r.text())
            this.notify(await keep(await r.json()))
        } catch (e) {
            this.notify('Không cào được: ' + e.message)
        } finally {
            this.crawling = false
        }
    }
    /** Cào lại thì bài đã làm vẫn giữ. */
    crawlExams() {
        return this.crawl('/api/exams', async (found) => {
            for (const { test, pdf } of found)
                if (pdf) await store.saveAudio(test.id + ':pdf', new File([Uint8Array.from(atob(pdf), (c) => c.charCodeAt(0))], test.id + '.pdf', { type: 'application/pdf' }))
            await this.save({ tests: found.map(({ test }, i) => ({ createdAt: Date.now() + i, answers: {}, done: {}, ...this.tests.find((t) => t.id === test.id), ...core.textOnly(test), discarded: false })) })
            return `Đã cào ${found.length} bộ, ${core.sum(found, (x) => Object.keys(x.test.key).length)} câu.`
        })
    }

    // ---------- Bài nói và viết TOEIC ----------
    /** Kho tasks giữ cả bộ câu hỏi cào về (kind 'set') và các lần làm. */
    taskSets = $derived([...bundledSets, ...this.tasks.filter((t) => t.kind === 'set').map((t) => t.set)])
    doneTasks = $derived(this.tasks.filter((t) => t.kind !== 'set' && !t.discarded).sort((a, b) => b.createdAt - a.createdAt))
    task = $state(null)
    taskResult = $state(null)
    openTask(set, numbers) {
        this.task = { set, numbers, i: 0, texts: local.get('draft:' + set.id) ?? {}, seconds: 0, phase: 'ready', left: 0, bars: emptyBars(), error: '' }
        this.overlay = set.kind
    }
    /** Tên các dạng câu trong một lần làm */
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

    // Thi nói: mỗi câu đi qua các chặng đọc thông tin, nghe câu hỏi, chuẩn bị, nói. Hết giờ tự sang chặng sau.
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
            skipCountdown = end
        })
    }
    /** Xong sớm: đang chuẩn bị thì nói luôn, đang nói thì dừng ghi. */
    skipPhase() {
        if (this.task.phase === 'talk') return stopRecorder?.()
        if (this.task.phase === 'listen') return voice.silence()
        skipCountdown?.()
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
            }).then((stop) => (stopRecorder = stop), fail),
        )
    }
    /** Thoát giữa chừng thì bỏ các câu đã ghi, không để file thừa trong máy. */
    stopSpeaking() {
        const run = this._speakingRun
        this._speakingRun = null
        if (!run) return
        skipCountdown?.()
        stopRecorder?.()
        for (const n of run.saved) store.deleteAudio(`task-${run.id}:${n}`)
    }

    setOf(t) {
        return this.taskSets.find((s) => s.id === t.setId)
    }
    async openTaskResult(t) {
        this.taskResult = { id: t.id, audio: {}, text: '', error: '', hasFile: false, canShare: false }
        this.overlay = 'taskResult'
        shareFile = null
        if (t.kind !== 'speaking') return
        const saved = await Promise.all(t.numbers.map((n) => store.getAudio(`task-${t.id}:${n}`)))
        if (this.taskResult.id !== t.id || saved.some((x) => !x)) return
        this.taskResult.audio = Object.fromEntries(saved.map((x, i) => [t.numbers[i], URL.createObjectURL(x.blob)]))
        shareFile = audioFile(await mergeToWav(saved.map((x) => x.blob)), 'toeic-speaking')
        Object.assign(this.taskResult, { hasFile: true, canShare: canShareFile(shareFile) })
    }
    get resultTask() {
        return this.tasks.find((t) => t.id === this.taskResult?.id)
    }
    async sendTask() {
        const t = this.resultTask
        // Không await trước share(), nếu không trình duyệt coi như không còn trong lần bấm.
        const copied = copyText(core.promptReview(this.setOf(t), t.numbers, t.texts))
        if (t.kind === 'speaking') this.taskResult.canShare ? await store.share(shareFile) : store.download(shareFile)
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

    // ---------- Kho ngữ pháp ----------
    openedLesson = $state(null)
    extraCards = $state({})
    quiz = $state(null)
    quizDraft = $state(null)
    quizPaste = $state('')
    quizError = $state('')
    cardOf(id) {
        return CARDS[id - 1] ?? this.extraCards[id] ?? { id, name: EXTRA_LESSON_NAMES[id], examples: [], link: [] }
    }
    get quizStats() {
        return core.quizStats(this.questions, this.today, core.examAnswers(this.keptTests))
    }
    /** Số câu trắc nghiệm có sẵn của từng bài */
    questionCounts = $state({})
    async loadQuestionCounts() {
        this.questionCounts = await fetch('content/questions/index.json').then((r) => (r.ok ? r.json() : {}), () => ({}))
    }
    accuracy(id) {
        const questions = this.questions.filter((x) => x.lesson === id && x.attempts && !x.discarded)
        const attempts = core.sum(questions, (x) => x.attempts)
        return attempts ? Math.round((core.sum(questions, (x) => x.correctCount) / attempts) * 100) : null
    }
    async openLesson(id) {
        const load = (folder) =>
            fetch(`content/${folder}/${String(id).padStart(2, '0')}.json`).then((r) => (r.ok ? r.json() : null), () => null)
        if (id > 15) this.extraCards[id] ??= (await load('lessons')) ?? undefined
        this.quiz = null
        this.openedLesson = { id, questions: (await load('questions')) ?? [] }
        scrollTo(0, 0)
    }
    goToLesson(id) {
        this.goTo('grammar')
        return this.openLesson(id)
    }
    /** Câu trong kho ghép với lịch sử làm bài, thêm các câu lấy bằng nút Lấy bài mới. */
    get lessonQuestions() {
        const { id, questions } = this.openedLesson
        const history = new Map(this.questions.filter((x) => x.lesson === id).map((x) => [x.id, x]))
        const bundled = questions.map((x) => ({ ...x, ...history.get(x.id) }))
        const known = new Set(questions.map((x) => x.id))
        return [...bundled, ...[...history.values()].filter((x) => x.text && !known.has(x.id))]
    }
    /** Đang mở một bài thì lấy câu của bài đó, không thì lấy các câu đang sai. */
    startQuiz() {
        const questions = core.pickQuestions(this.openedLesson ? this.lessonQuestions : this.quizStats.wrongNow)
        this.quiz = { questions, i: 0, picked: null, correct: 0 }
    }
    get currentQuestion() {
        return this.quiz?.questions[this.quiz.i]
    }
    async answerQuestion(j) {
        if (this.quiz.picked != null) return
        const x = this.currentQuestion
        const correct = j === x.answer
        this.quiz.picked = j
        if (correct) this.quiz.correct++
        await this.save({ questions: [core.recordAnswer(x, correct, core.localToday())] })
    }
    nextQuestion() {
        this.quiz.i++
        this.quiz.picked = null
    }
    async discardQuestion() {
        await this.save({ questions: [{ ...this.currentQuestion, discarded: true }] })
        this.nextQuestion()
    }
    /** Không chỉ định bài thì chọn bài hay làm sai nhất. */
    async getNewQuestions(id) {
        id ??= Array.from({ length: 24 }, (_, i) => i + 1)
            .filter((x) => this.accuracy(x) != null)
            .sort((a, b) => this.accuracy(a) - this.accuracy(b))[0] ?? this.plan.session?.topicId ?? 1
        if (this.openedLesson?.id !== id) await this.openLesson(id)
        this.setQuizDraft({ lesson: id, questions: null })
    }
    setQuizDraft(x) {
        this.quizDraft = x
        this.quizPaste = this.quizError = ''
        local.set('quizDraft', x)
    }
    copyMakeQuiz() {
        const existing = this.lessonQuestions.map((x) => x.text).slice(-40)
        this.copyPrompt(core.promptMakeQuiz(this.cardOf(this.quizDraft.lesson).focus, existing))
    }
    copySolveQuiz() {
        this.copyPrompt(core.promptSolveQuiz(this.quizDraft.questions))
    }
    filterQuiz() {
        const { good, skipped } = core.parseQuiz(this.quizPaste, this.quizDraft.lesson, this.lessonQuestions.map((x) => x.id))
        if (!good.length) return (this.quizError = 'Không có câu nào dùng được. Kiểm lại phần đã dán, hoặc bảo Gemini ra đề lại.')
        this.setQuizDraft({ ...this.quizDraft, questions: good, skipped })
    }
    async compareQuiz() {
        if (!Object.keys(core.parseAnswers(this.quizPaste)).length) return (this.quizError = 'Chưa đọc được dòng nào dạng “1 B”.')
        const kept = core.keepMatching(this.quizDraft.questions, this.quizPaste)
        await this.save({ questions: kept.map((x) => ({ ...x, attempts: 0, correctCount: 0 })) })
        this.notify(`Thêm ${kept.length} câu, bỏ ${this.quizDraft.questions.length - kept.length + this.quizDraft.skipped} câu.`)
        this.setQuizDraft(null)
    }

    // ---------- Linh tinh ----------
    dialog = $state(null)
    ask(title, message, action, { cancel = 'Giữ lại', danger = true } = {}) {
        return new Promise((resolve) => (this.dialog = { title, message, action, cancel, danger, resolve }))
    }
    resolveDialog(accepted) {
        this.dialog.resolve(accepted)
        this.dialog = null
    }
    get isRecording() {
        return (this.overlay === 'speak' && this.recording.active) || (this.overlay === 'speaking' && this.task.phase === 'talk')
    }
    dismiss() {
        if (this.dialog) return this.resolveDialog(false)
        if (!this.overlay || this.isRecording) return
        if (this.overlay === 'speaking' && this._speakingRun) return this.ask('Dừng bài nói?', 'Các câu đã nói trong lượt này không được lưu.', 'Dừng', { cancel: 'Nói tiếp' }).then((ok) => ok && this.close())
        if (this.overlay === 'handsFree') this.pauseHandsFree()
        this.close()
    }
    copyLivePrompt(topicId) {
        this.copyPrompt(core.promptLive(this.topicOf(topicId).en))
    }
    backupFile = $state.raw(null)
    async prepareBackup() {
        // Hai chạm: chạm đầu tạo file, chạm sau mới mở bảng Chia sẻ được ngay.
        this.backupFile = await store.createBackup()
    }
    async saveBackup() {
        const outcome = await store.share(this.backupFile)
        if (outcome === 'cancelled') return
        local.set('lastBackup', Date.now())
        this.backupFile = null
        this.notify(outcome === 'downloaded' ? 'Đã tải bản sao về máy.' : 'Đã lưu bản sao.')
    }
    async openBackup(ev) {
        const file = ev.target.files[0]
        ev.target.value = ''
        if (!file) return
        try {
            const count = await store.openBackup(file)
            Object.assign(this, await store.readAll())
            this.notify(count ? `Đã thêm hoặc cập nhật ${count} mục.` : 'Trên máy đã có đủ, không có gì mới hơn.')
        } catch (e) {
            this.notify(e.message)
        }
    }
}

export const app = new App()
