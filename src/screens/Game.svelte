<script>
    // A round played in Gemini: copy the prompt, paste the mistakes back
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'
    import LinkRow from '../components/LinkRow.svelte'
    import Panel from '../components/Panel.svelte'

    let pasted = $state('')
</script>

<Panel class="narrow" title={app.game.title}>
    <p>{app.game.note}</p>
    {#if app.game.example}<p class="muted">{app.game.example}</p>{/if}
    <div class="row"><Button icon="clipboard-copy" onclick={() => app.copyGame()}>Chép lời nhắn</Button></div>
    <LinkRow icon="external-link" href="https://gemini.google.com/app">Mở Gemini</LinkRow>
    <label>Chơi xong thì dán phần lỗi Gemini đưa ra<textarea rows="4" name="mistakes" placeholder="LOI: câu sai => câu đúng => lý do" bind:value={pasted}></textarea></label>
    <div class="row">
        <Button onclick={() => app.finishGame(pasted)}>Đã chơi xong</Button>
        <Button kind="plain" onclick={() => (app.game = null)}>Quay lại</Button>
    </div>
</Panel>
