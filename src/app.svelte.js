import { tick } from 'svelte'
import { MediaQuery } from 'svelte/reactivity'
import * as core from './lib/core.js'
import * as store from './lib/store.js'
import * as voice from './lib/voice.js'
import { recordAudio, audioFile } from './lib/recorder.js'
import { clock, shortDate } from './lib/format.js'
import { CARDS, SPARE_TOPICS } from './lib/grammar.js'
import { local, copyText, emptyBars, barAt, raiseBar, canShareFile } from './state/shared.js'
import { withExams } from './state/exams.svelte.js'
import { withTasks } from './state/tasks.svelte.js'
import { withGrammar } from './state/grammar.svelte.js'
import { withSync } from './state/sync.svelte.js'
import { withErrorLog } from './state/errorlog.svelte.js'
import { withPractice } from './state/practice.svelte.js'

const [schedule, samples] = await Promise.all(['schedule', 'samples'].map(async (name) => (await fetch(`content/${name}.json`)).json()))
const STEP_KEYS = {
    1: ['review', 'card', 'speak', 'send', 'speakAgain'],
    2: ['review', 'read', 'grammar', 'speak'],
    3: ['reviewTopic', 'speak', 'send'],
}

const darkSystem = new MediaQuery('prefers-color-scheme: dark')

let wakeLock = null

class Base {
    // ---------- Data ----------
    topics = $state.raw([])
    takes = $state.raw([])
    sentences = $state.raw([])
    questions = $state.raw([])
    tests = $state.raw([])
    tasks = $state.raw([])
    drills = $state.raw([])
    listens = $state.raw([])
    plays = $state.raw([])
    screen = $state('home')
    today = $state(core.localToday())
    ready = $state(false)
    loadError = $state('')
    toast = $state('')
    choice = $state(null)
    overlay = $state(null)
    stepsDone = $state({})
    inSession = $state(false)
    stepKey = $state(null)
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
        navigator.storage?.persist?.().catch(() => {})
        this.autoSync()
        if (!local.get('guideSeen') && !this.studyDays.size) this.overlay = 'guide'
        voice.onVoicesReady(() => (this.hasVietVoice = voice.hasVietVoice()))
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.autoSync()
                return this.pauseHandsFree()
            }
            if (!this.overlay) this.today = core.localToday()
        })
    }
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
        this.openedLesson = this.quiz = this.drill = this.game = null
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

    // ---------- Today ----------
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
    isSkipped(step) {
        return !!this.stepsToday.skipped?.includes(step) && !this.isStepFulfilled(step)
    }
    isStepFulfilled(step) {
        if (step === 'review') return !this.dueToday.length
        if (step === 'speak') return !!this.todayTake
        if (step === 'send') return this.todayTake?.stuckCount != null
        return false
    }
    // per day only, not backed up
    get stepsKey() {
        return [this.today, this.plan.session?.topicId, this.plan.session?.day].join(' ')
    }
    get stepsToday() {
        return this.stepsDone.key === this.stepsKey ? this.stepsDone : { keys: [] }
    }
    get nextStep() {
        return this.steps[core.nextStepIndex(this.steps.map((b) => this.isStepDone(b.key)))] ?? null
    }
    markStepDone(step, skipped = false) {
        const { keys, skipped: old = [] } = this.stepsToday
        const others = old.filter((x) => x !== step)
        this.stepsDone = { key: this.stepsKey, keys: [...new Set([...keys, step])], skipped: skipped ? [...others, step] : others }
        local.set('stepsDone', this.stepsDone)
    }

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
    get upcomingSession() {
        return core.remainingSessions(schedule, this.spokenTakes)[0] ?? null
    }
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

    // ---------- Topics ----------
    savedTopic(id) {
        const t = this.topics.find((x) => x.id === id)
        return { id, name: schedule.topicNames[id], en: CARDS[id - 1].en, ...t }
    }
    topicOf(id) {
        const t = this.savedTopic(id)
        if (t.passage) return t
        const { passage, questions, words } = samples.topics[id]
        return { ...t, passage, questions, words, isSample: true }
    }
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

    // ---------- Speaking and recording ----------
    recording = $state(null)
    draft = $state.raw(null)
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
            this._stopRecorder = await recordAudio({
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
        this._stopRecorder?.()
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
        // recording first, so the draft survives an error
        await store.saveAudio(t.id, { blob, seconds })
        await this.save({ takes: [t] })
        await store.deleteAudio('draft')
        this.draft = null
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
        // sharing only works right inside the tap
        const audio = await store.getAudio(t.id)
        this._shareFile = audio && audioFile(audio.blob, `topic-${t.topicId}-day-${t.kind}`)
        Object.assign(this.feedback, { hasFile: !!this._shareFile, canShare: canShareFile(this._shareFile) })
    }
    feedbackPrompt(typed) {
        const { topicId, kind } = this.feedback.take
        return core.promptFeedback(CARDS[topicId - 1].focus, kind === 1, typed)
    }
    async sendToGemini() {
        // no await before share()
        const copied = copyText(this.feedbackPrompt())
        const outcome = this.feedback.canShare ? await store.share(this._shareFile) : store.download(this._shareFile)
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

    // ---------- Sentences ----------
    query = $state('')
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

    // ---------- Hands-free ----------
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

    // ---------- Sample passages ----------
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

    // ---------- Misc ----------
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

class App extends withPractice(withErrorLog(withSync(withGrammar(withTasks(withExams(Base)))))) {}

export const app = new App()
