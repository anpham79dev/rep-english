<script>
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'

    const d = $derived(app.dictation)
    const line = $derived(d.lines[d.i])
    const missed = $derived(d.result?.filter((w) => w.missed).length)
    const onkeydown = (e) => {
        if (e.key !== 'Enter' || e.shiftKey) return
        e.preventDefault()
        app.checkDictation()
    }
</script>

<div class="stage">
    <div>
        <h2>{d.title}</h2>
        {#if line}
            <p class="muted">Câu {d.i + 1} trên {d.lines.length}</p>
            <div class="row">
                <Button icon="play" onclick={() => app.playDictation()}>Nghe</Button>
                <Button kind="soft" icon="play" onclick={() => app.playDictation(true)}>Nghe chậm</Button>
            </div>
            {#if d.result}
                <p class="big-sentence section" lang="en">{#each d.result as { word, missed }}<span class={{ misheard: missed }}>{word}</span>{' '}{/each}</p>
                <p class="muted">{missed ? `Nghe sót hoặc sai ${missed} từ, là các từ gạch chân.` : 'Đúng hết.'}</p>
                <p class="muted" lang="en">{d.typed}</p>
            {:else}
                {#key d.i}<textarea rows="4" lang="en" name="dictation" aria-label="Câu vừa nghe" placeholder="Gõ câu vừa nghe, Enter để kiểm tra" autocapitalize="off" autocorrect="off" spellcheck="false" bind:value={app.dictation.typed} {onkeydown} {@attach (node) => node.focus()}></textarea>{/key}
            {/if}
        {:else}
            <p class="big-sentence">Xong {d.lines.length} câu.</p>
            {#if d.total}<p>Lần này đúng {Math.round((d.right / d.total) * 100)}% số từ.</p>{/if}
        {/if}
    </div>
    {#if !line}<Button kind="large" onclick={() => app.close()}>Xong</Button>
    {:else if d.result}{#key d.i}<Button kind="large" onclick={() => app.nextDictation()} {@attach (node) => node.focus()}>Câu tiếp</Button>{/key}
    {:else}
        <div class="actions"><Button kind="large soft" onclick={() => app.nextDictation()}>Bỏ qua</Button><Button kind="large" disabled={!d.typed.trim()} onclick={() => app.checkDictation()}>Kiểm tra</Button></div>
    {/if}
</div>
