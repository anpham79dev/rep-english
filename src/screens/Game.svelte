<script>
    // A round played in Gemini: copy the prompt, paste the mistakes back
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'
    import LinkRow from '../components/LinkRow.svelte'
    import Panel from '../components/Panel.svelte'

    let pasted = $state('')
    let said = $state('')
    const send = async (e) => {
        e.preventDefault()
        const text = said.trim()
        if (!text || app.aiBusy) return
        said = ''
        await app.sendTurn(text)
    }
</script>

<Panel class="narrow" title={app.game.title}>
    <p>{app.game.note}</p>
    {#if app.game.example}<p class="muted">{app.game.example}</p>{/if}
    {#if app.hasAI}
        {#each app.chat as turn}
            <p class={turn.mine ? 'own' : 'drill-text'} lang="en">{turn.text}</p>
            {#if !turn.mine}<Button kind="plain" icon="volume-2" onclick={() => app.say(turn.text)}>Nghe</Button>{/if}
        {/each}
        {#if app.aiBusy}<p class="muted" role="status">Gemini đang trả lời.</p>{/if}
        {#if app.chat.length}
            <form onsubmit={send}>
                <label>Lượt của bạn<textarea rows="3" name="turn" lang="en" placeholder="Trả lời bằng tiếng Anh" bind:value={said}></textarea></label>
                <div class="row">
                    <button type="submit" class="btn" disabled={app.aiBusy || !said.trim()}>Gửi</button>
                    {#if app.canListen}<Button kind="soft" icon="mic" onclick={async () => (said = await app.dictate())}>Nói</Button>{/if}
                    <Button kind="soft" disabled={app.aiBusy} onclick={() => app.endChat()}>Kết thúc và chấm lỗi</Button>
                </div>
            </form>
        {:else}
            <div class="row"><Button icon="play" disabled={app.aiBusy} onclick={() => app.sendTurn()}>Chơi trong app</Button></div>
        {/if}
        <p class="muted small">Hoặc chơi qua app Gemini:</p>
    {/if}
    <div class="row"><Button icon="clipboard-copy" onclick={() => app.copyPrompt(app.game.prompt)}>Chép lời nhắn</Button></div>
    <LinkRow icon="external-link" href="https://gemini.google.com/app">Mở Gemini</LinkRow>
    <label>Chơi xong thì dán phần lỗi Gemini đưa ra<textarea rows="4" name="mistakes" placeholder="LOI: câu sai => câu đúng => lý do" bind:value={pasted}></textarea></label>
    <div class="row">
        <Button onclick={() => app.finishGame(pasted)}>Đã chơi xong</Button>
        <Button kind="plain" onclick={() => (app.game = null)}>Quay lại</Button>
    </div>
</Panel>
