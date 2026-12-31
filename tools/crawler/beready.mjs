import { load } from 'cheerio'

const base = 'https://bereadyeducation.com/english-tests/toeic/'

export async function beReadyReading(download) {
    const entries = []
    for (let edition = 1; edition <= 5; edition++) {
        const source = edition === 1 ? base : base + 'reading-practice-test-' + edition + '/'
        const $ = load((await download(source, 'beready-reading-' + edition + '.html')).toString('utf8'))
        const test = { id: 'beready-reading-' + edition, name: 'BeReady · TOEIC Reading ' + edition, source, key: {}, items: {} }
        const next = { 5: 101, 6: 131, 7: 147 }
        function add(part, text, options, answer, explanation, passage) {
            if (!text || options.length !== 4 || options.some((o) => !o) || !/^[0-3]$/.test(answer)) throw new Error('Invalid question: ' + source)
            const n = next[part]++
            test.items[n] = { text, options, explanation, passage }
            test.key[n] = 'ABCD'[Number(answer)]
        }
        for (const section of $('section.et-sec')) {
            const part = Number($(section).find('h2').text().match(/^Part ([567]):/)?.[1])
            if (!part) continue
            let passage = $(section).find('.et-passage p').toArray().map((p) => $(p).text().trim()).join('\n\n')
            if (part === 7 && !passage) throw new Error('Missing passage: ' + source)
            for (const el of $(section).find('.qcard')) {
                const card = $(el)
                const explanation = card.find('.fqa p').text().trim()
                if (part === 6) {
                    const body = card.find('.et-text').clone()
                    const first = next[part]
                    for (const gap of body.find('select')) {
                        const n = next[part]
                        const options = $(gap).find('option').filter((_, opt) => $(opt).attr('value') !== '').map((_, opt) => $(opt).text().trim()).get()
                        add(part, 'Gap ' + n, options, $(gap).attr('data-ok'), explanation)
                        $(gap).replaceWith('[' + n + ']')
                    }
                    if (first === next[part]) throw new Error('Missing gaps: ' + source)
                    test.items[first].passage = body.text().trim()
                } else {
                    const options = card.find('button[data-o] span').map((_, opt) => $(opt).text().trim()).get()
                    const answer = card.attr('data-ok')
                    if (explanation.match(/^Answer ([A-D]):/)?.[1] !== 'ABCD'[Number(answer)]) throw new Error('Answer mismatch: ' + source)
                    add(part, card.find('h3').text().replace(/^\d+\.\s*/, '').trim(), options, answer, explanation, passage || undefined)
                    passage = ''
                }
            }
        }
        if (next[5] !== 111 || next[6] !== (edition === 1 ? 135 : 139) || next[7] !== (edition === 1 ? 151 : 160)) throw new Error('Incomplete reading test: ' + source)
        entries.push({ test })
    }
    return entries
}
