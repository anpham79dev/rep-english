// The exercise player, the 100 task types and the 52-week plan. Mixed into App in app.svelte.js.
import * as core from '../lib/core.js'
import * as voice from '../lib/voice.js'
import { BANK_TYPES, bankItem, cardItems, episodePrompt, seeded, take, gamePrompt, interviewPrompt, mixTypes, parseMistakes, toItem, weekOf } from '../lib/practice.js'
import { grade } from '../core/grade.ts'
import { makeDrill } from '../lib/errorlog.js'
import { copyText } from './shared.js'

const [plan, samples] = await Promise.all(['plan', 'items'].map(async (name) => (await fetch(`content/${name}.json`)).json()))
const shuffle = (list) => list.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x)
let bank
const loadBank = () => (bank ??= (async () => {
    const lessons = Object.keys(await (await fetch('content/questions/index.json')).json())
    const files = await Promise.all(lessons.map(async (n) => (await fetch(`content/questions/${n.padStart(2, '0')}.json`)).json()))
    return files.flat()
})())

export const withPractice = (Base) => class extends Base {
    content = plan
    practiceTab = $state('types')
    drill = $state(null)
    /** The task type or episode being played with Gemini. */
    game = $state.raw(null)
    weekShown = $state(null)

    get planWeek() {
        return plan.weeks[(this.weekShown ?? weekOf(this.today)) - 1]
    }
    hasItems(type) {
        return !!samples[type.n] || type.n in BANK_TYPES
    }

    start(items, rules = {}) {
        if (!items.length) return this.notify('Chưa có câu nào để luyện.')
        this.drill = { items, i: 0, correct: 0, wrong: 0, ...rules }
        this.resetDrill()
    }
    resetDrill() {
        const item = this.drillItem
        const shuffled = item?.frame === 'order' ? shuffle(item.parts) : []
        Object.assign(this.drill, { reply: [], texts: [], result: null, hidden: false, shuffled })
    }
    async playBank({ count, weak, missed, heal, lives, monthly }, name, typeId = 0) {
        let pool = await loadBank()
        const random = monthly ? seeded(this.today.slice(0, 7)) : Math.random
        if (missed) {
            const wrong = new Set(this.questions.filter((q) => Object.values(q.history ?? {}).some(([tried, right]) => right < tried)).map((q) => q.id))
            pool = pool.filter((q) => wrong.has(q.id))
        }
        if (weak) {
            const lessons = this.errorRows.filter((r) => r.point.startsWith('grammar:')).slice(0, weak === true ? 3 : weak).map((r) => +r.point.split(':')[1])
            if (lessons.length) pool = pool.filter((q) => lessons.includes(q.lesson))
        }
        const picked = take(pool, count, random)
        const spare = heal ? take(pool.filter((q) => !picked.includes(q)), 30).map(bankItem) : []
        const items = picked.map((q) => ({ ...bankItem(q), type: name, typeId }))
        const before = this.plays.filter((p) => p.title === name && p.total).at(-1)
        this.start(items, { name, typeId, heal, spare, lives, before, scored: true })
    }
    playCheck(check) {
        if (check.bank) return this.playBank(check.bank, check.name)
        const items = check.types.flatMap((n) => (samples[n] ?? []).map((raw, i) => toItem(plan.types[n - 1], raw, i)))
        this.start(take(items, 12), { name: check.name, scored: true, before: this.plays.filter((p) => p.title === check.name && p.total).at(-1) })
    }
    playType(type) {
        if (type.n in BANK_TYPES) return this.playBank(BANK_TYPES[type.n], type.name, type.n)
        if (this.hasItems(type)) return this.start(take(samples[type.n].map((raw, i) => toItem(type, raw, i)), 5))
        this.game = { title: type.name, note: type.how, example: type.example, prompt: gamePrompt(type, this.planWeek), type: type.n }
    }
    playMix() {
        const own = makeDrill(this.errorRows).slice(0, 2)
        const types = mixTypes(plan.types.filter((t) => samples[t.n]), this.plays, 6 - own.length)
        this.start(shuffle([...own, ...types.map((t) => toItem(t, take(samples[t.n], 1)[0]))]))
    }
    playCards() {
        this.start(cardItems(this.dueToday, this.sentences))
    }
    playEpisode() {
        const week = this.planWeek
        this.game = { title: week.episode.title, note: week.episode.story, example: week.episode.goal, prompt: episodePrompt(week) }
    }
    playInterview(group) {
        this.game = { title: `Phỏng vấn: ${group.group}`, note: 'Gemini hỏi từng câu, bạn trả lời bằng giọng nói.', prompt: interviewPrompt(group.questions) }
    }
    async copyGame() {
        this.notify((await copyText(this.game.prompt)) ? 'Đã chép. Mở Gemini rồi dán vào.' : 'Không chép được, hãy bôi đen rồi chép.')
    }
    async finishGame(pasted) {
        const mistakes = parseMistakes(pasted)
        await this.save({ plays: [{ id: crypto.randomUUID(), type: this.game.type ?? 0, date: core.localToday(), createdAt: Date.now(), mistakes }] })
        this.game = null
        this.notify(mistakes.length ? `Đã ghi, ${mistakes.length} lỗi vào Sổ lỗi.` : 'Đã ghi một lượt chơi.')
    }
    say(text) {
        return voice.speak([text])
    }

    get drillItem() {
        return this.drill?.items[this.drill.i]
    }
    /** What the grader expects for each frame. */
    drillAnswer() {
        const item = this.drillItem
        const { reply, texts, shuffled } = this.drill
        if (item.frame === 'order') return reply.map((i) => shuffled[+i])
        return ['type-short', 'type-long', 'pair', 'fill-table'].includes(item.frame) ? [...texts] : reply
    }
    get drillNeeds() {
        const item = this.drillItem
        return item.steps?.length ?? item.pairs?.length ?? item.blanks?.length ?? item.parts?.length ?? 1
    }
    get drillSolution() {
        const item = this.drillItem
        if (item.options) return item.right.map((i) => item.options[i]).join(', ')
        if (item.steps) return item.steps.map((s) => s.answers[0]).join(' / ')
        if (item.pairs) return item.pairs.map((p) => p.join(' = ')).join(', ')
        if (item.blanks) return item.blanks.map((b) => b.answers[0]).join(' / ')
        if (item.hits) return item.hits.map((h) => item.text.trim().split(/\s+/)[h.word]).join(', ')
        if (item.presses) return [...new Set(item.presses.flat())].map((i) => item.boxes[i].text).join(', ')
        return item.parts?.join(' ') ?? item.answers?.[0] ?? item.source
    }
    /** Tapping: one choice, or positions picked in order. */
    pickDrill(value) {
        if (this.drill.result != null) return
        const { reply } = this.drill
        const single = this.drillItem.frame === 'choose' && this.drillItem.right.length === 1
        this.drill.reply = single ? [value] : reply.includes(value) ? reply.filter((x) => x !== value) : [...reply, value]
    }
    async checkDrill() {
        const item = this.drillItem
        const ok = !!grade(item, this.drillAnswer())?.every(Boolean)
        this.drill.result = ok
        if (ok) this.drill.correct++
        else {
            this.drill.wrong++
            if (this.drill.heal) this.drill.items.push(...this.drill.spare.splice(0, this.drill.heal))
        }
        const date = core.localToday()
        const via = ['choose', 'tap-text', 'pair'].includes(item.frame) ? 'read' : 'write'
        const changes = {}
        if (item.point) changes.drills = [{ id: crypto.randomUUID(), point: item.point, via, ok: ok ? 1 : 0, date }]
        if (item.typeId) changes.plays = [{ id: crypto.randomUUID(), type: item.typeId, date, createdAt: Date.now() }]
        if (item.card) changes.sentences = [core.gradeSentence(item.card, ok, date)]
        if (Object.keys(changes).length) await this.save(changes)
    }
    /** Skipping counts as played, so the mix rests this type. */
    async skipDrill() {
        const { typeId } = this.drillItem
        if (typeId) await this.save({ plays: [{ id: crypto.randomUUID(), type: typeId, date: core.localToday(), createdAt: Date.now() }] })
        this.nextDrill()
    }
    async nextDrill() {
        const out = this.drill.lives && this.drill.wrong >= this.drill.lives
        this.drill.i = out ? this.drill.items.length : this.drill.i + 1
        if (this.drillItem) return this.resetDrill()
        const { scored, name, typeId = 0, correct, wrong } = this.drill
        if (scored) await this.save({ plays: [{ id: crypto.randomUUID(), type: typeId, title: name, correct, total: correct + wrong, date: core.localToday(), createdAt: Date.now() }] })
    }
}
