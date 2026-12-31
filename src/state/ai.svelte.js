// Gemini inside the app, through /api/ai. Mixed into App in app.svelte.js.
import * as core from '../lib/core.js'
import * as cloud from '../lib/cloud.js'
import * as store from '../lib/store.js'
import * as voice from '../lib/voice.js'
import { MISTAKE_LINE, parseVerdict, verdictPrompt } from '../lib/practice.js'

export const withAI = (Base) => class extends Base {
    aiBusy = $state(false)
    /** Turns of the game being played: { mine, text } */
    chat = $state([])

    get hasAI() {
        return !!this.account
    }
    /** The answer, or null after telling why not. */
    async askAI(prompt, audio = []) {
        if (this.aiBusy) return null
        this.aiBusy = true
        try {
            return await cloud.askGemini(this.account.token, prompt, audio)
        } catch (e) {
            this.notify(e.message)
            return null
        } finally {
            this.aiBusy = false
        }
    }
    async audioOf(keys) {
        const saved = await Promise.all(keys.map((k) => store.getAudio(k)))
        return saved.every(Boolean) ? saved.map((x) => x.blob) : null
    }

    async correctTake() {
        const audio = await this.audioOf([this.feedback.take.id])
        if (!audio) return (this.feedback.error = 'Máy này không có bản ghi của lần nói này.')
        await this.takeFeedback(await this.askAI(this.feedbackPrompt(), audio))
    }
    async correctIdeas() {
        const ideas = this.feedback.ideas.split('\n').map((s) => s.trim()).filter(Boolean)
        if (!ideas.length) return this.notify('Gõ ít nhất một chỗ bí.')
        await this.takeFeedback(await this.askAI(this.feedbackPrompt({ topic: this.topicOf(this.feedback.take.topicId).en, ideas })))
    }
    async takeFeedback(text) {
        if (!text) return
        Object.assign(this.feedback, { text, phase: 2 })
        await this.saveFeedback()
    }
    async scoreTask() {
        const t = this.resultTask
        const audio = t.kind === 'speaking' ? await this.audioOf(t.numbers.map((n) => `task-${t.id}:${n}`)) : []
        if (!audio) return (this.taskResult.error = 'Bản ghi không có trên máy này.')
        const text = await this.askAI(core.promptReview(this.setOf(t), t.numbers, t.texts), audio)
        if (!text) return
        this.taskResult.text = text
        await this.saveReview()
    }
    async makeQuizNow() {
        const questions = await this.askAI(core.promptMakeQuiz(this.cardOf(this.quizDraft.lesson).focus, this.lessonQuestions.map((x) => x.text).slice(-40)))
        if (!questions) return
        this.quizPaste = questions
        this.filterQuiz()
        if (!this.quizDraft.questions) return
        const answers = await this.askAI(core.promptSolveQuiz(this.quizDraft.questions))
        if (!answers) return
        this.quizPaste = answers
        await this.compareQuiz()
    }
    /** null when there is no verdict. */
    async judge(item, said) {
        const text = await this.askAI(verdictPrompt(item, said))
        return text && parseVerdict(text)
    }

    async sendTurn(said = '') {
        if (said) this.chat.push({ mine: true, text: said })
        const history = this.chat.map((x) => `${x.mine ? 'Learner' : 'You'}: ${x.text}`).join('\n')
        const reply = await this.askAI(history ? `${this.game.prompt}\n\nConversation so far:\n${history}\nSay only your next turn.` : this.game.prompt)
        if (reply) this.chat.push({ mine: false, text: reply.trim() })
    }
    async endChat() {
        const said = this.chat.filter((x) => x.mine).map((x) => x.text)
        if (!said.length) return this.notify('Chưa nói câu nào.')
        const text = await this.askAI(`Check these English sentences from a Vietnamese learner:\n${said.join('\n')}\nThen ${MISTAKE_LINE}`)
        if (text) await this.finishGame(text)
    }
    async dictate() {
        voice.silence()
        try {
            return (await voice.listen()) ?? ''
        } catch (e) {
            this.notify(e.message)
            return ''
        }
    }
}
