import * as core from '../lib/core.js'
import * as store from '../lib/store.js'
import * as voice from '../lib/voice.js'
import { DAYS } from '../lib/labels.js'
import { local, wordId } from './shared.js'

export const withExams = (Base) => class extends Base {
    // ---------- Reading tests ----------
    keptTests = $derived(this.tests.filter((t) => !t.discarded))
    activeTests = $derived(this.keptTests.filter((t) => core.blocksOf(t).length).sort((a, b) => a.createdAt - b.createdAt))
    studyDays = $derived(core.studyDays(this.spokenTakes, this.keptTests, this.doneTasks))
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
    toggleFlag(n) {
        const { [n]: old, ...flags } = this.examTest.flags ?? {}
        return this.changeTest({ flags: old ? flags : { ...flags, [n]: true } })
    }
    saveMark(mark) {
        const others = (this.examTest.marks ?? []).filter((m) => m.id !== mark.id)
        return this.changeTest({ marks: [...others, { ...mark, id: mark.id ?? crypto.randomUUID() }] })
    }
    removeMark(id) {
        return this.changeTest({ marks: this.examTest.marks.filter((m) => m.id !== id) })
    }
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
            await this.save({ tests: [{ ...old, name: name.trim() || 'Đề chưa đặt tên', key, ...(pdf && { pdfSize: pdf.size }) }] })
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
        const catalogs = import.meta.glob('/tools/crawler/raw/exams.json', { query: '?url', import: 'default' })
        const load = Object.values(catalogs)[0]
        if (!load) return
        const url = await load()
        if (import.meta.env.PROD && local.get('examCatalog') === url && this.tests.length) return
        // revalidate, the URL stays the same after a sync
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
                const files = import.meta.glob('/tools/crawler/raw/exam-ets-sample.pdf', { query: '?url', import: 'default' })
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
    crawlExams() {
        return this.crawl('/api/exams', async (found) => {
            for (const { test, pdf } of found)
                if (pdf) await store.saveAudio(test.id + ':pdf', new File([Uint8Array.from(atob(pdf), (c) => c.charCodeAt(0))], test.id + '.pdf', { type: 'application/pdf' }))
            await this.save({ tests: found.map(({ test }, i) => ({ createdAt: Date.now() + i, answers: {}, done: {}, ...this.tests.find((t) => t.id === test.id), ...core.textOnly(test), discarded: false })) })
            return `Đã cào ${found.length} bộ, ${core.sum(found, (x) => Object.keys(x.test.key).length)} câu.`
        })
    }
}
