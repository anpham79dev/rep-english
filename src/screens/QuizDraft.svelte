<script>
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'

    const count = $derived(app.quizDraft.questions?.length)
</script>

<div class="section">
    <h3>{count ? 'Bước 2: nhờ Gemini giải lại' : 'Bước 1: nhờ Gemini ra đề'}</h3>
    <p>{count ? `Còn ${count} câu sau khi lọc. Dán lời nhắn vào một đoạn chat mới để Gemini giải lại từ đầu.` : 'Dán lời nhắn vào Gemini, rồi dán câu trả lời vào đây.'}</p>
    {#if app.hasAI && !count}<Button disabled={app.aiBusy} onclick={() => app.makeQuizNow()}>{app.aiBusy ? 'Gemini đang ra đề' : 'Ra đề ngay trong app'}</Button>{/if}
    <Button kind="soft" icon="clipboard-copy" onclick={() => (count ? app.copySolveQuiz() : app.copyMakeQuiz())}>Chép lời nhắn</Button>
    <textarea rows="6" bind:value={app.quizPaste} name="quiz-answer" placeholder="Câu trả lời của Gemini" aria-label="Câu trả lời của Gemini"></textarea>
    {#if app.quizError}<p class="error" role="alert">{app.quizError}</p>{/if}
    <div class="row">
        <Button onclick={() => (count ? app.compareQuiz() : app.filterQuiz())}>{count ? 'So và lưu' : 'Lọc câu'}</Button>
        <Button kind="plain" onclick={() => app.setQuizDraft(null)}>Huỷ</Button>
    </div>
</div>
