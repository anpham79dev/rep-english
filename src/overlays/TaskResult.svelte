<script>
    import { app } from '../app.svelte.js'
    import { maxScore, taskScore } from '../lib/core.js'
    import Button from '../components/Button.svelte'
    import Corrections from '../components/Corrections.svelte'
    import Icon from '../components/Icon.svelte'
    import TaskPrompt from '../components/TaskPrompt.svelte'
    import StepPage from '../components/StepPage.svelte'

    const t = $derived(app.resultTask)
    const set = $derived(app.setOf(t))
    const result = $derived(app.taskResult)
    const speaking = $derived(t.kind === 'speaking')
    const score = $derived(taskScore(t))
    const sendLabel = $derived(!speaking ? 'Chép bài để gửi Gemini' : result.canShare ? 'Gửi bản ghi sang Gemini' : 'Tải bản ghi và chép lời nhắn')
</script>

<StepPage title={app.taskName(t)} action={t.review ? 'Xong' : 'Dán câu trả lời của Gemini'} onaction={() => (t.review ? app.close() : app.pasteReview())}>
    {#if t.review}
        <p class="big-sentence">{score.got} trên {score.max} điểm</p>
        <p class="muted">Gemini chấm theo thang của ETS, chỉ để tham khảo.</p>
        {#if t.review.mistakes.length}
            <h3>Câu cần sửa</h3>
            <Corrections items={t.review.mistakes} />
        {/if}
        <h3>Bài mẫu để học theo</h3>
        <div class="exam-text" lang="en"><p>{t.review.model}</p></div>
        <h3>Câu đã thêm vào danh sách ôn</h3>
        <ul>{#each t.review.sentences as { vi, en }}<li><b lang="en">{en}</b><small class="under">{vi}</small></li>{/each}</ul>
    {:else}
        {#if app.hasAI}
            <Button kind="large wide" icon="send" disabled={app.aiBusy || (speaking && !result.hasFile)} onclick={() => app.scoreTask()}>{app.aiBusy ? 'Gemini đang chấm' : 'Chấm ngay trong app'}</Button>
            <p class="muted">Hoặc làm qua app Gemini như dưới đây.</p>
        {/if}
        <ol class="numbered">
            <li><p>{speaking ? (result.canShare ? 'Bấm nút dưới, chọn Gemini, rồi dán lời nhắn và gửi.' : 'Bấm nút dưới, mở Gemini, gắn file vừa tải, dán lời nhắn rồi gửi.') : 'Bấm nút dưới, mở Gemini, dán rồi gửi.'}</p>
                <Button kind="soft" icon="send" disabled={speaking && !result.hasFile} onclick={() => app.sendTask()}>{sendLabel}</Button></li>
            <li><p>Chép cả câu trả lời của Gemini, quay lại đây và bấm nút xanh ở cuối.</p></li>
        </ol>
        {#if result.error}<p class="error" role="alert">{result.error}</p>{/if}
        <details open={!!result.error}><summary>Dán bằng tay<Icon name="chevron-down" /></summary>
            <textarea rows="5" name="review" placeholder="Dán câu trả lời vào đây" aria-label="Câu trả lời của Gemini" bind:value={app.taskResult.text}></textarea>
            <Button kind="soft" onclick={() => app.saveReview()}>Lưu điểm</Button>
        </details>
    {/if}
    <h3>Bài của bạn</h3>
    {#each t.numbers as n (n)}
        {const item = $derived(set?.items[n])}
        <div class="exam-question">
            <p class="line"><b>Câu {n}</b>{#if t.review}<b>{t.review.scores[n].score}/{maxScore(t.kind, n)}</b>{/if}</p>
            {#if item}<details><summary>Xem đề<Icon name="chevron-down" /></summary><TaskPrompt {item} /></details>{/if}
            {#if speaking}{#if result.audio[n]}<audio controls src={result.audio[n]} aria-label="Bản ghi câu {n}"></audio>{:else}<p class="muted">Bản ghi không có trên máy này.</p>{/if}
            {:else}<p class="own" lang="en">{t.texts[n] || 'Chưa viết'}</p>{/if}
            {#if t.review?.scores[n].vi}<p class="muted">{t.review.scores[n].vi}</p>{/if}
        </div>
    {/each}
    <Button kind="plain back" icon="trash-2" onclick={() => app.discardTask(t)}>Bỏ bài này</Button>
</StepPage>
