import { writeFileSync, renameSync } from 'node:fs'
import { crawlExams } from './exams.mjs'
import { resolve } from './shared.mjs'

const entries = await crawlExams()
const tests = entries.map(({ test }) => test)
for (const test of tests) {
    const numbers = Object.keys(test.key)
    if (!numbers.length || numbers.some((n) => !/^[A-D]$/.test(test.key[n]) || (!test.items?.[n] && !test.script?.some((g) => +n >= g.from && +n <= g.to)))) {
        throw new Error(`Incomplete question data: ${test.name}`)
    }
    console.log(`${test.name}: ${numbers.length} questions`)
}
const out = 'raw/exams.json'
writeFileSync(resolve(out + '.tmp'), JSON.stringify(tests, null, 2) + '\n')
renameSync(resolve(out + '.tmp'), resolve(out))
