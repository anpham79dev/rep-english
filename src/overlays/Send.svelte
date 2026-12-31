<script>
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'
    import Icon from '../components/Icon.svelte'
    import LinkRow from '../components/LinkRow.svelte'

    const feedback = $derived(app.feedback)
</script>

<div class="narrow">
    {#if app.hasAI && feedback.hasFile && feedback.phase === 1}
        <Button kind="large wide" icon="send" disabled={app.aiBusy} onclick={() => app.correctTake()}>{app.aiBusy ? 'Gemini đang nghe' : 'Sửa ngay trong app'}</Button>
        {#if feedback.error}<p class="error" role="alert">{feedback.error}</p>{/if}
        <p class="muted">Hoặc làm qua app Gemini như dưới đây.</p>
    {/if}
    {#if feedback.phase === 1}
        <h2>Nhờ Gemini sửa bài nói</h2>
        <p>App đã soạn sẵn lời nhắn cho Gemini. Bạn làm 3 việc:</p>
        <ol class="numbered">
            <li><h3>{feedback.canShare ? 'Bấm nút dưới, chọn app Gemini' : 'Bấm nút dưới để tải bản ghi về máy'}</h3></li>
            <li><h3>{feedback.canShare ? 'Dán lời nhắn vào Gemini rồi gửi' : 'Mở Gemini, gắn file đó, dán lời nhắn rồi gửi'}</h3><p>Lời nhắn được chép sẵn khi bạn bấm nút.</p></li>
            <li><h3>Chép câu trả lời, quay lại đây</h3></li>
        </ol>
        {#if feedback.hasFile}
            <Button kind="large wide" icon={feedback.canShare ? 'send' : 'download'} onclick={() => app.sendToGemini()}>{feedback.canShare ? 'Gửi cho Gemini' : 'Tải bản ghi và chép lời nhắn'}</Button>
        {:else}
            <p class="error">Máy này không có bản ghi của lần nói này. Dùng cách tự gõ ở dưới.</p>
        {/if}
        <Button kind="plain wide" onclick={() => (feedback.phase = 2)}>Tôi đã có câu trả lời</Button>
    {:else}
        <h2>Dán câu trả lời của Gemini</h2>
        <p>Trong Gemini, chép cả câu trả lời rồi quay lại đây bấm nút dưới.{feedback.take.kind === 1 ? ' Đừng đọc trước phần BAI, mai bạn sẽ đọc bài đó.' : ''}</p>
        {#if !feedback.canShare}<LinkRow icon="external-link" href="https://gemini.google.com/app">Mở Gemini</LinkRow>{/if}
        <Button kind="large wide" icon="clipboard-paste" onclick={() => app.pasteFeedback()}>Dán câu trả lời</Button>
        {#if feedback.error}<p class="error" role="alert">{feedback.error}</p>{/if}
        <textarea rows="5" bind:value={feedback.text} name="feedback" placeholder="Hoặc tự dán vào ô này" aria-label="Câu trả lời của Gemini"></textarea>
        <div class="row">
            {#if feedback.text}<Button onclick={() => app.saveFeedback()}>Lưu</Button>{/if}
            <Button kind="plain" icon="arrow-left" onclick={() => (feedback.phase = 1)}>Gửi lại bản ghi</Button>
            <Button kind="plain" icon="clipboard-copy" onclick={() => app.copyPrompt(app.feedbackPrompt())}>Chép lại lời nhắn</Button>
        </div>
    {/if}
    <details>
        <summary>Gemini không nghe được file<Icon name="chevron-down" /></summary>
        <p>Gõ các ý chưa nói được bằng tiếng Việt, mỗi dòng một ý. Gemini sẽ viết câu tiếng Anh.</p>
        <textarea rows="4" bind:value={feedback.ideas} name="stuck-ideas" placeholder="Ghi lại ý bạn bị bí" aria-label="Các chỗ bí"></textarea>
        {#if app.hasAI}<Button disabled={app.aiBusy} onclick={() => app.correctIdeas()}>{app.aiBusy ? 'Gemini đang viết' : 'Viết câu giúp tôi'}</Button>{/if}
        <Button kind="soft" icon="clipboard-copy" onclick={() => app.copyTypedPrompt()}>Chép lời nhắn không cần file</Button>
    </details>
</div>
