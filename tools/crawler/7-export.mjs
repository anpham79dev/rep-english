import { isMain, pad, read, write } from './shared.mjs'
import { LESSON_GROUPS } from '../../src/lib/grammar.js'

export const exportQuestions = (questions, lesson) =>
    questions.filter((c) => c.lesson === lesson).map(({ id, text, options, answer, explanation, translation, source }) => ({ id, lesson, text, options, answer, explanation, translation, source }))

if (isMain(import.meta.url)) {
    const questions = read('approved.json', [])
    const counts = {}
    for (const n of LESSON_GROUPS.flatMap(([, ids]) => ids)) {
        const items = exportQuestions(questions, n)
        write(`../../public/content/questions/${pad(n)}.json`, items)
        counts[n] = items.length
    }
    write('../../public/content/questions/index.json', counts)
    write('../../public/content/credits.txt', `Bài giảng: VOA Learning English (learningenglish.voanews.com), phạm vi công cộng.
Câu bài tập: Tatoeba (tatoeba.org), CC BY 2.0 France, qua ManyThings (www.manythings.org/anki). Tác giả từng câu nằm ở trường "source".
Bộ ngữ pháp TOEIC trong công việc và các câu ghi nguồn tự biên soạn do Rep English biên soạn.
`)
    console.log(`Exported ${questions.length} questions`)
}
