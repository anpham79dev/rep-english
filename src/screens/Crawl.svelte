<script>
    // Chỉ có khi chạy npm run dev: cào cả loạt, rồi nhờ Gemini duyệt từng lô. Phần chạy nằm ở tools/crawler/vite-plugin.mjs.
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'
    import Panel from '../components/Panel.svelte'

    let batches = $state.raw([])
    let log = $state('')
    let running = $state(false)
    let answer = $state('')
    const batch = $derived(batches[0])

    const refresh = async () => (batches = await fetch('/api/crawl').then((r) => r.json()))
    refresh()

    async function run(body = {}) {
        running = true
        log = ''
        try {
            const r = await fetch('/api/crawl', { method: 'POST', headers: { 'x-englishgym': '1' }, body: JSON.stringify(body) })
            for await (const text of r.body.pipeThrough(new TextDecoderStream())) log += text
            await refresh()
            app.loadQuestionCounts()
        } catch (e) {
            log += 'LỖI: ' + e.message
        } finally {
            running = false
        }
    }
    async function saveAnswer() {
        await run({ name: batch.name, answer })
        answer = ''
    }
</script>

<Panel title="Cào bài từ web">
    <p class="muted">Tải bài VOA và câu Tatoeba, tạo câu trắc nghiệm rồi lọc. File nào có rồi thì không tải lại. Chỉ chạy được trên máy tính này.</p>
    <div class="row"><Button icon="download" disabled={running} onclick={() => run()}>{running ? 'Đang chạy' : 'Cào cả loạt'}</Button></div>
    {#if log}<pre class="log" aria-live="polite">{log}</pre>{/if}
    {#if batch}
        <div class="section">
            <h3>Còn {batches.length} lô chờ duyệt</h3>
            <p>Dán lời nhắn vào một đoạn chat Gemini mới, rồi dán câu trả lời vào đây. Lô này có {batch.count} câu.</p>
            <Button kind="soft" icon="clipboard-copy" onclick={() => app.copyPrompt(batch.prompt)}>Chép lời nhắn</Button>
            <textarea rows="5" bind:value={answer} name="review-answer" placeholder="Câu trả lời của Gemini" aria-label="Câu trả lời của Gemini"></textarea>
            <div class="row"><Button disabled={running || !answer.trim()} onclick={saveAnswer}>Lưu câu đạt</Button></div>
        </div>
    {/if}
</Panel>
