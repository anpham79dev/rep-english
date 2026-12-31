import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { extractLesson } from '../2-extract.mjs'
import { checkCard } from '../3-check-cards.mjs'
import { generateQuestions } from '../4-generate.mjs'
import { filterQuestions } from '../5-filter.mjs'
import { gradeBatch, makeBatch } from '../6-review.mjs'
import { exportQuestions } from '../7-export.mjs'
import { parseEtsTasks } from '../tasks.mjs'
import { findPages, parseEtsKey, parseEtsScript, parsePracticePage } from '../exams.mjs'

const file = (name) => readFileSync(new URL(name, import.meta.url), 'utf8')
const generate = (en) => generateQuestions(en, 'dịch', 'nguồn')
const fullText = (c) => c.text.replace('[...]', c.options[c.answer])

test('lesson split: right title, no Related section', () => {
    const lesson = extractLesson(file('sample.html'))
    assert.deepEqual([lesson.title, lesson.date, lesson.blocked], ['Bài mẫu', '2016-08-25', false])
    assert.deepEqual(lesson.paragraphs.slice(0, 2), ['He works every day.', 'Where does he work?'])
    assert.doesNotMatch(lesson.paragraphs.join(' '), /Related|Another|Forum|mistake/)
    assert.equal(lesson.newWords.length, 1)
})
test('a card must quote the source lesson', () => {
    const card = { formula: 'a', usage: 'b', pitfall: 'c', focus: 'd', examples: Array(4).fill(['x', 'He doesn’t work.']) }
    assert.deepEqual(checkCard(card, "So he said: He doesn't work."), checkCard(card, "He doesn't work."))
    assert.equal(checkCard(card, 'khác').length, 4)
})
test('question generation: 20 sample pairs', () => {
    const pairs = JSON.parse(file('sentences.json')).map((en) => [en, generate(en)])
    assert.deepEqual(pairs.filter(([, items]) => !items.length).map(([en]) => en), ['Tom can barely see.', 'I put it there yesterday.', 'Hello there, my friend.', 'The news is good.'])
    for (const [en, items] of pairs) for (const c of items) {
        assert.equal(fullText(c), en)
        assert.equal(new Set(c.options).size, 4)
    }
})
test('two runs give the same ids and order', () => assert.deepEqual(generate('We met in April.'), generate('We met in April.')))
test('filter: short sentences, banned words, repeated verbs', () => {
    const sentences = ['He works.', 'He kills old birds.', 'He works at home.', 'He works at night.', 'He works at noon.', 'He works at school.']
    assert.equal(filterQuestions(sentences.flatMap(generate).filter((c) => c.lesson === 2))[2].length, 3)
})
test('review: two answers, wrong answer and missing lines are dropped', () => {
    const questions = ['He works here.', 'She likes tea.', 'Tom needs help.', 'She sings well.', 'He eats rice.'].flatMap(generate).filter((c) => c.lesson === 2)
    const traps = ['I am learning French.', 'You can swim here.'].flatMap(generate)
    const { batch } = makeBatch(questions, traps)
    const correct = (c) => 'ABCD'[c.options.indexOf(fullText(c).split(' ')[1])]
    const real = batch.filter((c) => !c.trap)
    const overrides = new Map([[real[0], 'AB'], [real[1], 'ABCD'[(real[1].answer + 1) % 4]], [real[2], null], [real[3], correct(real[3]) + ' V']])
    const reply = (catchesTraps) => batch.map((c, i) => {
        const code = c.trap ? 'ABCD'[(c.answer + (catchesTraps ? 3 : 0)) % 4] : overrides.has(c) ? overrides.get(c) : correct(c)
        return code && `${i + 1} ${code}`
    }).filter(Boolean).join('\n')
    const kept = gradeBatch(batch, reply(true))
    assert.deepEqual(kept.map((c) => c.id), real.slice(3).map((c) => c.id))
    assert.equal(kept[0].translation, undefined)
    assert.equal(gradeBatch(batch, reply(false)), null)
    assert.equal('trap' in exportQuestions(kept, 2)[0], false)
})
test('ETS test: key, script by speaker, page of each question', () => {
    assert.deepEqual(parseEtsKey('1 B\nCorrect Answers\n1 A 101 D\n7 C'), { 1: 'A', 7: 'C', 101: 'D' })
    const script = parseEtsScript(`SCRIPT FOR THE LISTENING
(N) Directions for part two.
7. (W-Br) Where is //it//? [5 seconds]
(M-Cn) (A) Here.
(B) There
now.
(N) Questions 32 through 34 refer to the following conversation.
(W-Am) Hello.
32. Why is she calling?
This is the end of the Listening test`)
    assert.deepEqual(script.map((g) => [g.from, g.to, g.lines.map((l) => l.voice).join(' ')]), [[7, 7, 'N W-Br M-Cn M-Cn'], [32, 34, 'N W-Am N N']])
    assert.deepEqual(script[0].lines.slice(1).map((l) => l.text), ['Where is it?', '(A) Here.', '(B) There now.'])
    assert.deepEqual(findPages(['bìa', '101. The\n102. A', '101. lại'], [101, 102, 103]), { 101: 2, 102: 2 })
})
test('reading practice page: questions, choices, key', () => {
    const page = parsePracticePage(`<div id="toeic-exercise"><div class="question-card" data-correct="B"><p class="question-text"><span class="question-number">1</span>He ____ late.</p>
        <div class="choice-options"><label><span><strong>A.</strong> be</span></label><label><span><strong>B.</strong> is</span></label><label><span><strong>C.</strong> are</span></label></div><div class="feedback" data-explanation="Ngôi ba"></div></div></div>`, 5)
    assert.deepEqual([page.key, page.items[101]], [{ 101: 'B' }, { text: 'He ____ late.', options: ['be', 'is', 'are'], explanation: 'Ngôi ba' }])
})
test('ETS speaking and writing: one item per question, emails keep line breaks', () => {
    const pages = ['', '', '',
        'you will read aloud the text. Then you will have 45 seconds to read the text aloud.\nHello every-\none.\nQuestions 3–4: Describe',
        'Example 1:\n(Narrator): A survey.\nQuestion 5: How?\nQuestion 6: What?\nQuestion 7: Why?\nExample 2:\n(Narrator): B',
        'You will hear Question 10 two times.\n(Narrator): A call.\nQuestion 8: When?\nQuestion 9: Where?\nQuestion 10: Who?',
        'Question:\n(Narrator): Some people. Your opinion?', '',
        'In this part of the test, you write. complete this part of the test.\nairport terminal, so',
        'Directions: Read the e-mail.\nFrom: A\nTo: B\nSubject: C\nSent: July 23, 4:32 P.M.\nWelcome!\nDirections: Respond to the e-mail. Ask TWO things.\n(Type your response here.)',
        'Directions\n(Type your response here.)\nWhat do you think?']
    const [speaking, writing] = parseEtsTasks(pages)
    assert.deepEqual(Object.values(speaking.items).map((x) => x.text), ['Hello everyone.', undefined, 'How?', 'What?', 'Why?', 'When?', 'Where?', 'Who?', 'Some people. Your opinion?'])
    assert.deepEqual([speaking.items[7].intro, writing.items[1].words, writing.items[6].info, writing.items[6].task, writing.items[8].text], ['A survey.', ['airport terminal', 'so'], 'From: A\nTo: B\nSubject: C\nSent: July 23, 4:32 P.M.\n\nWelcome!', 'Ask TWO things.', 'What do you think?'])
})
