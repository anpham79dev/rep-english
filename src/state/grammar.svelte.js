import * as core from '../lib/core.js'
import { CARDS, EXTRA_LESSON_NAMES, LESSON_GROUPS } from '../lib/grammar.js'
import { local } from './shared.js'

export const withGrammar = (Base) => class extends Base {
    // ---------- Grammar question bank ----------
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
    get lessonQuestions() {
        const { id, questions } = this.openedLesson
        const history = new Map(this.questions.filter((x) => x.lesson === id).map((x) => [x.id, x]))
        const bundled = questions.map((x) => ({ ...x, ...history.get(x.id) }))
        const known = new Set(questions.map((x) => x.id))
        return [...bundled, ...[...history.values()].filter((x) => x.text && !known.has(x.id))]
    }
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
    async getNewQuestions(id) {
        id ??= LESSON_GROUPS.flatMap(([, ids]) => ids)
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
}
