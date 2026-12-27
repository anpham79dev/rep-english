<script>
    import { app } from '../app.svelte.js'
    import Icon from '../components/Icon.svelte'
    import Panel from '../components/Panel.svelte'

    const FILTERS = { all: 'Tất cả', new: 'Chưa làm', doing: 'Đang làm', done: 'Đã xong' }
    let filter = $state('all')
    let query = $state('')
    let level = $state('')
    const tests = $derived(app.activeTests.map((test) => {
        const blocks = app.blocksOf(test)
        const graded = blocks.filter((b) => b.graded)
        const scored = graded.filter((b) => b.hasKey)
        const total = scored.reduce((s, b) => s + b.numbers.length, 0)
        return {
            test, blocks: blocks.length, done: graded.length,
            questions: blocks.reduce((s, b) => s + b.numbers.length, 0),
            minutes: blocks.reduce((s, b) => s + b.minutes, 0),
            rate: total ? Math.round((scored.reduce((s, b) => s + b.right, 0) / total) * 100) : null,
            status: graded.length === blocks.length ? 'done' : graded.length || Object.keys(test.answers).length ? 'doing' : 'new',
        }
    }))
    const terms = $derived(query.toLowerCase().trim().split(/\s+/))
    const shown = $derived(tests.filter(({ test, status }) =>
        (filter === 'all' || status === filter) && (!level || test.level === level)
        && terms.every((term) => test.name.toLowerCase().includes(term))))
    const lengthOf = ({ test }) => test.level ? test.readingWords + test.listeningWords : Number.MAX_SAFE_INTEGER
    const groups = $derived([
        ['Thi thử · 200 câu', shown.filter((t) => t.questions === 200).sort((a, b) => lengthOf(a) - lengthOf(b))],
        ['Đề mẫu và bài luyện ngắn', shown.filter((t) => t.questions !== 200)],
    ])
</script>

{#if tests.length > 1}
    <div class="filters">
        <div class="chips">{#each Object.entries(FILTERS) as [key, name] (key)}<button aria-pressed={filter === key} onclick={() => (filter = key)}>{name} <small>{key === 'all' ? tests.length : tests.filter((t) => t.status === key).length}</small></button>{/each}</div>
        {#if tests.some((t) => t.test.level)}
            <select aria-label="Độ khó ước tính" bind:value={level} style="width:auto">
                <option value="">Mọi độ khó</option>
                {#each ['Cơ bản', 'Trung bình', 'Nâng cao'] as label}<option>{label}</option>{/each}
            </select>
        {/if}
        <label class="search"><Icon name="search" /><input type="search" name="exam-search" aria-label="Tìm đề" placeholder="Tìm đề" bind:value={query} /></label>
    </div>
{/if}
{#if tests.length}
    {#if !shown.length}<p class="muted">Không có đề nào khớp.</p>{/if}
    {#each groups as [title, entries] (title)}
    {#if entries.length}
    <h2 class="collection">{title}</h2>
    <div class="library">
        {#each entries as { test, blocks, done, questions, minutes, rate, status } (test.id)}
            <button class="panel test-card" onclick={() => app.openExamSetup(test)}>
                <b>{test.name}</b>
                <small>{questions} câu, {minutes} phút{test.level ? ' · ' + test.level : ''}</small>
                <span class="meter"><i style="width:{(done / blocks) * 100}%"></i></span>
                <small>{status === 'new' ? 'Chưa làm' : `Xong ${done}/${blocks} phần`}{rate == null ? '' : `, đúng ${rate}%`}</small>
            </button>
        {/each}
    </div>
    {/if}
    {/each}
{:else}
    <Panel title="Chưa có đề nào">
        <p>Bấm Thêm đề rồi chọn file nghe, file PDF và dán đáp án của đề ETS bạn có. Làm bằng sách giấy cũng được, chỉ cần dán đáp án.</p>
        {#if import.meta.env.DEV}<p>Bấm Cào đề để lấy đề mẫu chính thức của ETS và bài luyện đọc miễn phí.</p>{/if}
    </Panel>
{/if}
<p class="muted small below">Đề chỉ nằm trong trình duyệt này, không gửi đi đâu.</p>
