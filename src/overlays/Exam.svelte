<script>
    // Phòng thi: có câu hỏi thì hiện câu hỏi, không thì hiện phiếu trả lời để dùng với PDF hoặc sách
    import { app } from '../app.svelte.js'
    import { clock } from '../lib/format.js'
    import { paintMarks, readSelection } from '../lib/marks.js'
    import * as voice from '../lib/voice.js'
    import Button from '../components/Button.svelte'
    import Icon from '../components/Icon.svelte'
    import IconButton from '../components/IconButton.svelte'

    const exam = $derived(app.exam)
    const test = $derived(app.examTest)
    const block = $derived(exam.block)
    const graded = $derived(app.examGraded)
    const right = $derived(graded?.filter((x) => x.right).length)
    const wrong = $derived(graded?.filter((x) => x.answer && !x.right) ?? [])
    const hasKey = $derived(graded?.some((x) => x.answer))
    const byNumber = $derived(new Map(graded?.map((x) => [x.n, x])))
    const inBlock = (g) => block.numbers.some((n) => n >= g.from && n <= g.to)
    const script = $derived((test.script ?? []).filter(inBlock))
    const hasListening = $derived(block.numbers.some((n) => n <= 100))
    const passages = $derived([6, 7].filter((part) => block.keys.includes(part === 6 ? 'r2' : 'r3')).flatMap((part) => (test.passages?.[part] ?? []).map((text, i) => ({ id: `part${part}-${i}`, text }))))
    // Mở PDF ngay trang có câu đầu của phần này
    const pdfUrl = $derived(`${exam.pdf?.url}#page=${block.numbers.map((n) => test.pages?.[n]).find(Boolean) ?? 1}`)
    const answered = $derived(block.numbers.filter((n) => exam.answers[n]).length)
    const left = $derived(exam.limit && !graded ? Math.max(0, exam.limit * 60 - (exam.seconds - exam.startedAt)) : null)
    const locked = $derived(exam.real && !graded)

    let onlyWrong = $state(false)
    let showNumbers = $state(false)
    let showNotes = $state(false)
    let selected = $state(null)
    let meaning = $state(null)
    const shown = $derived(graded && onlyWrong ? wrong.map((x) => x.n) : block.numbers)
    const listeningAt = $derived(new Map(script.map((g) => [shown.find((n) => n >= g.from && n <= g.to), g])))
    const headings = $derived(new Map(exam.blocks.map((b) => [shown.find((n) => b.numbers.includes(n)), b.name])))
    // Bài đọc chung đi theo câu đầu tiên đang hiện, kể cả khi xem lại hay làm lại câu sai.
    const readingAt = $derived.by(() => {
        const passages = new Map()
        let start
        for (let n = 131; n <= 200; n++) {
            if (n === 147 || n === 176) start = undefined
            if (test.items?.[n]?.passage || test.items?.[n]?.photo) start = n
            if (start && shown.includes(n)) {
                passages.set(n, start)
                start = undefined
            }
        }
        return passages
    })
    const marks = $derived((test.marks ?? []).filter((m) => m.text))

    // Part 2 chỉ có ba lựa chọn
    const lettersOf = (n) => (n >= 7 && n <= 31 ? 'ABC' : 'ABCD').split('')
    const markOf = (n, letter) => {
        const x = byNumber.get(n)
        return { right: x?.answer === letter, wrong: x?.answer && x.picked === letter && !x.right }
    }
    const jump = (n) => {
        showNumbers = false
        document.getElementById('q' + n)?.scrollIntoView({ block: 'center' })
    }
    const clear = () => {
        selected = meaning = null
        getSelection().removeAllRanges()
    }
    const mark = async (note) => {
        await app.saveMark({ ...$state.snapshot(selected), note: '' })
        clear()
        if (note) showNotes = true
    }
    const saveWord = async () => {
        if (!meaning.trim()) return
        await app.saveWord(selected.text, meaning.trim())
        clear()
    }

    $effect(() => {
        if (graded) return
        const timer = setInterval(() => {
            app.exam.seconds++
            if (left !== 0) return
            clearInterval(timer)
            app.submitExam(true)
        }, 1000)
        return () => clearInterval(timer)
    })
    $effect(() => {
        shown
        paintMarks(marks)
    })
    $effect(() => () => paintMarks([]))
</script>

<svelte:document onselectionchange={() => meaning == null && (selected = readSelection())} />

{#snippet flag(n)}
    {#if !graded && !exam.retry}<IconButton icon="flag" label={test.flags?.[n] ? `Bỏ cờ câu ${n}` : `Đặt cờ câu ${n}`} aria-pressed={!!test.flags?.[n]} onclick={() => app.toggleFlag(n)} />{/if}
{/snippet}

<div class="exam-head">
    <h2>{block.name}</h2>
    <p class="muted">{test.name}{exam.real ? ', thi thử' : ''}</p>
</div>

<div class="exam-body">
    {#if exam.pdf}<iframe src="{pdfUrl}&navpanes=0&view=FitH" title="Đề PDF"></iframe>{/if}
    <div>
        {#if graded}
            <p class="big-sentence">{hasKey ? `Đúng ${right} trên ${graded.length} câu` : 'Đã nộp. Thêm đáp án để chấm điểm.'}</p>
            {#if wrong.length}<div class="row">
                <Button onclick={() => app.retryWrong()}>Làm lại {wrong.length} câu sai</Button>
                <div class="chips"><button aria-pressed={onlyWrong} onclick={() => (onlyWrong = !onlyWrong)}>Chỉ xem câu sai</button></div>
            </div>{/if}
        {/if}
        {#if exam.pdf}<a class="btn soft open-pdf" href={pdfUrl} target="_blank"><Icon name="external-link" />Mở đề PDF</a>{/if}
        {#if hasListening}
            {#each exam.audio as { name, url }, i (url)}
                {#if locked}
                    <!-- svelte-ignore a11y_media_has_caption -->
                    <audio src={url} id="audio{i}"></audio>
                    <button class="lesson-row" disabled={exam.played.includes(url)} onclick={() => (exam.played.push(url), document.getElementById('audio' + i).play())}><Icon name="play" /><span>{exam.played.includes(url) ? 'Đã phát' : 'Phát'} {name}</span></button>
                {:else}<p>{name}</p><audio controls src={url} aria-label={name}></audio>{/if}
            {/each}
            {#if !exam.audio.length && !script.length}
                <p class="notice">Đề này chưa có file nghe. Thêm file ở trang của đề, mục Sửa tên, file và đáp án.</p>
            {/if}
            {#if graded && script.length}
                <details><summary>Xem lời thoại<Icon name="chevron-down" /></summary>
                    {#each script as g (g.from)}<div class="exam-text section" lang="en" data-mark="script{g.from}">{#each g.lines as { text }, i (i)}<p>{text}</p>{/each}</div>{/each}
                </details>
            {/if}
        {/if}
        {#each passages as { id, text } (id)}<div class="exam-text section" lang="en" data-mark={id}><p>{text}</p></div>{/each}

        <div class="section">
            {#each shown as n (n)}
                {const item = $derived(test.items?.[n])}
                {const g = $derived(listeningAt.get(n))}
                {const reading = $derived(readingAt.get(n))}
                {#if exam.blocks.length > 1 && headings.has(n)}<h3 class="exam-part">{headings.get(n)}</h3>{/if}
                {#if g?.photo}<img class="exam-photo" src={g.photo} alt="Ảnh câu {n}" />{/if}
                {#if g && !exam.audio.length}
                    <button class="lesson-row" disabled={locked && exam.played.includes(g.from)} onclick={() => app.readScript(g)}>
                        <Icon name={exam.reading === g.from ? 'square' : 'play'} /><span>{g.from === g.to ? `Nghe câu ${g.from}` : `Nghe câu ${g.from} đến ${g.to}`}</span>
                    </button>
                {/if}
                {#if item}
                    {#if reading && test.items[reading].photo}<img class="exam-photo" src={test.items[reading].photo} alt="Tài liệu câu {reading}" />{/if}
                    {#if (reading && test.items[reading].passage) || (n < 131 && item.passage)}<div class="exam-text" lang="en" data-mark="passage{reading ?? n}">{#each test.items[reading ?? n].passage.split('\n') as line}<p>{line}</p>{/each}</div>{/if}
                    <div class="exam-question" id="q{n}">
                        <div class="line"><p lang="en"><b>{n}.</b> <span data-mark="q{n}">{item.text}</span></p>{@render flag(n)}</div>
                        <div class="options">
                            {#each item.options as option, i (i)}
                                {const letter = 'ABCD'[i]}
                                <button lang="en" disabled={!!graded} class={{ picked: !graded && exam.answers[n] === letter, ...markOf(n, letter) }} aria-pressed={exam.answers[n] === letter} onclick={() => app.pickAnswer(n, letter)}>{letter}. {option}<Icon name={markOf(n, letter).wrong ? 'x' : 'check'} /></button>
                            {/each}
                        </div>
                        {#if graded && item.explanation}<p class="muted" lang="en">{item.explanation}</p>{/if}
                        {#if graded && item.text}<Button kind="plain back" icon="clipboard-copy" onclick={() => app.copyQuestion(n)}>Chép câu này để hỏi Gemini</Button>{/if}
                    </div>
                {:else}
                    <div class="answer-row" id="q{n}"><b>{n}</b>
                        {#each lettersOf(n) as letter (letter)}<button class={['letter', markOf(n, letter)]} disabled={!!graded} aria-label="Câu {n}, {letter}" aria-pressed={exam.answers[n] === letter && !graded} onclick={() => app.pickAnswer(n, letter)}>{letter}</button>{/each}
                        {#if byNumber.get(n)?.answer}<small>{byNumber.get(n).right ? 'Đúng' : byNumber.get(n).picked ? 'Sai' : 'Bỏ trống'}</small>{/if}
                        {@render flag(n)}
                    </div>
                    {#if graded && g?.explanation}<p class="muted" lang="en">{g.explanation}</p>{/if}
                {/if}
            {/each}
        </div>
        {#if marks.length}
            <details bind:open={showNotes}><summary>Chữ đã tô và ghi chú ({marks.length})<Icon name="chevron-down" /></summary>
                {#each marks as m (m.id)}
                    <div class="note"><q lang="en">{m.text}</q><IconButton icon="trash-2" label="Xoá phần tô này" onclick={() => app.removeMark(m.id)} />
                        <input type="text" name="note" aria-label="Ghi chú" placeholder="Ghi chú" value={m.note} onchange={(e) => app.saveMark({ ...m, note: e.target.value })} /></div>
                {/each}
            </details>
        {/if}
    </div>
</div>

<div class="exam-bar">
    {#if selected}
        <!-- Giữ đoạn đang bôi khi bấm nút -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div class="selection" onpointerdown={(e) => e.target.tagName !== 'INPUT' && e.preventDefault()}>
            <q lang="en">{selected.text}</q>
            {#if meaning == null}
                <div class="tools">
                    <Button kind="soft" icon="highlighter" onclick={() => mark(false)}>Tô</Button>
                    <Button kind="soft" icon="sticky-note" onclick={() => mark(true)}>Ghi chú</Button>
                    {#if !locked}
                        <Button kind="soft" icon="volume-2" onclick={() => voice.speak([selected.text])}>Nghe</Button>
                        {#if selected.text.length < 80}<Button kind="soft" icon="list-plus" onclick={() => (meaning = '')}>Lưu từ</Button>{/if}
                    {/if}
                </div>
            {:else}
                <form class="tools" onsubmit={(e) => (e.preventDefault(), saveWord())}>
                    <input type="text" name="meaning" aria-label="Nghĩa tiếng Việt" placeholder="Nghĩa tiếng Việt" bind:value={meaning} {@attach (node) => node.focus()} />
                    <a class="btn soft" href="https://translate.google.com/?sl=en&tl=vi&text={encodeURIComponent(selected.text)}" target="_blank" rel="noopener">Tra nghĩa</a>
                    <button class="btn" type="submit">Lưu</button>
                    <Button kind="plain" onclick={clear}>Thôi</Button>
                </form>
            {/if}
        </div>
    {:else}
        {#if showNumbers}
            <div class="palette">
                {#each shown as n (n)}
                    {const x = $derived(byNumber.get(n))}
                    <button class={{ picked: !graded && exam.answers[n], right: x?.right, wrong: x?.answer && !x.right, flagged: test.flags?.[n] && !graded }} aria-label="Đến câu {n}{exam.answers[n] ? ', đã chọn' : ''}{test.flags?.[n] ? ', có cờ' : ''}" onclick={() => jump(n)}>{n}</button>
                {/each}
            </div>
        {/if}
        <div class="bar">
            <Button kind="soft" icon="layout-grid" aria-expanded={showNumbers} onclick={() => (showNumbers = !showNumbers)}>{graded ? 'Các câu' : `${answered}/${block.numbers.length}`}</Button>
            <p class={{ error: left != null && left < 60 }}><b>{clock(left ?? app.examSeconds)}</b><small>{left == null ? `nên xong trong ${block.minutes} phút` : 'còn lại'}</small></p>
            {#if graded}<Button onclick={() => app.close()}>Xong</Button>
            {:else}<Button onclick={() => app.submitExam()}>Nộp bài</Button>{/if}
        </div>
    {/if}
</div>
