<script>
    // Plays a run of exercises: app.drill
    import { app } from '../app.svelte.js'
    import Button from './Button.svelte'
    import Panel from './Panel.svelte'

    const drill = $derived(app.drill)
    const item = $derived(app.drillItem)
    const done = $derived(drill.result != null)
    const ready = $derived(item && app.drillAnswer().filter((x) => String(x ?? '').trim()).length >= app.drillNeeds)
    const words = $derived(item?.frame === 'tap-text' ? item.text.trim().split(/\s+/) : [])
    const choices = $derived(item?.frame === 'pair' ? item.pairs.map((p) => p[1]).sort() : [])
    const blankAt = (row, col) => item.blanks.findIndex((b) => b.row === row && b.col === col)
    const picked = (i) => drill.reply.includes(String(i))

    let gone = $state(false)
    // timed reading: the text disappears
    $effect(() => {
        gone = false
        if (!item?.seconds) return
        const timer = setTimeout(() => (gone = true), item.seconds * 1000)
        return () => clearTimeout(timer)
    })
</script>

<Panel class="narrow">
    {#if item}
        <p class="muted">Câu {drill.i + 1}{drill.lives ? `, còn ${drill.lives - drill.wrong} mạng` : ` trên ${drill.items.length}`}. {item.type && item.type !== item.ask ? item.type : ''}{item.point ? app.pointName(item.point) : ''}</p>
        <h2>{item.ask}</h2>
        {#if item.text && item.frame !== 'tap-text'}
            {#if gone}<p class="muted">Đoạn đã biến mất.</p>{:else}<p class="drill-text" lang="en">{item.text}</p>{/if}
        {/if}
        {#if item.frame === 'choose'}
            <div class="drill-list">{#each item.options as option, i}<Button kind="soft" aria-pressed={picked(i)} onclick={() => app.pickDrill(String(i))}>{option}</Button>{/each}</div>
        {:else if item.frame === 'tap-text'}
            <div class="chips" lang="en">{#each words as word, i}<button aria-pressed={picked(i)} onclick={() => app.pickDrill(String(i))}>{word}</button>{/each}</div>
        {:else if item.frame === 'order'}
            <p class="drill-built" lang="en">{drill.reply.map((i) => drill.shuffled[+i]).join(' ') || 'Chạm theo đúng thứ tự'}</p>
            <div class="chips" lang="en">{#each drill.shuffled as part, i}<button aria-pressed={picked(i)} onclick={() => app.pickDrill(String(i))}>{part}</button>{/each}</div>
        {:else if item.frame === 'stage'}
            <p class="drill-built">Đã bấm: {drill.reply.map((i) => item.boxes[+i].text).join(', ') || 'chưa bấm gì'}</p>
            <div class="chips">{#each item.boxes as box, i}<button class="stage-{box.color}" aria-pressed={picked(i)} onclick={() => app.pickDrill(String(i))}>{box.text}</button>{/each}</div>
        {:else if item.frame === 'pair'}
            {#each item.pairs as [left], i}
                <label>{left}<select name="pair-{i}" bind:value={app.drill.texts[i]} disabled={done}><option value="">Chọn</option>{#each choices as choice}<option>{choice}</option>{/each}</select></label>
            {/each}
        {:else if item.frame === 'fill-table'}
            <table>
                <thead><tr>{#each item.head as h}<th>{h}</th>{/each}</tr></thead>
                <tbody>
                    {#each item.rows as row, r}
                        <tr>{#each row as cell, c}{const at = blankAt(r, c)}<td>{#if at < 0}{cell}{:else}<input name="cell-{at}" aria-label="Ô {at + 1}" placeholder="Điền" bind:value={app.drill.texts[at]} disabled={done} />{/if}</td>{/each}</tr>
                    {/each}
                </tbody>
            </table>
        {:else if item.frame === 'type-long'}
            {#if item.grade === 'compare' && drill.hidden}<p class="muted">Đoạn đã che.</p>
            {:else if item.source}<p class="drill-text" lang="en">{item.source}</p>{/if}
            {#if item.grade === 'compare' && !drill.hidden}<Button kind="soft" onclick={() => (app.drill.hidden = true)}>Che lại rồi gõ</Button>
            {:else}<textarea rows="3" lang="en" name="answer" aria-label="Câu trả lời" placeholder="Gõ bằng tiếng Anh" bind:value={app.drill.texts[0]} disabled={done}></textarea>{/if}
        {:else}
            {#if item.start}<p class="drill-text" lang="en">{item.start}</p>{/if}
            {#each item.steps as step, i}
                <label>{step.ask}<input name="step-{i}" lang="en" placeholder="Gõ câu trả lời" autocomplete="off" bind:value={app.drill.texts[i]} disabled={done} /></label>
            {/each}
        {/if}
        {#if done}
            <p class="drill-result {drill.result ? 'right' : 'wrong'}" role="status">{drill.unchecked ? 'Đạt luật, chưa kiểm ngữ pháp.' : drill.result ? 'Đúng.' : 'Chưa đúng.'} <span lang="en">{drill.result ? '' : drill.verdict?.right || app.drillSolution}</span></p>
            {#if drill.verdict?.why}<p class="muted">{drill.verdict.why}</p>{/if}
            {#if item.why}<p class="muted">{item.why}</p>{/if}
        {/if}
        <div class="row">
            {#if done}<Button onclick={() => app.nextDrill()}>Tiếp</Button>
            {:else}<Button disabled={!ready || app.aiBusy} onclick={() => app.checkDrill()}>{app.aiBusy ? 'Gemini đang chấm' : 'Kiểm tra'}</Button>{/if}
            {#if !done && !drill.scored}<Button kind="soft" onclick={() => app.skipDrill()}>Bỏ qua</Button>{/if}
            <Button kind="plain" onclick={() => (app.drill = null)}>Dừng</Button>
        </div>
    {:else}
        <h2>Đúng {drill.correct} trên {drill.scored ? drill.correct + drill.wrong : drill.items.length} câu</h2>
        {#if drill.before}<p class="muted">Lần trước: đúng {drill.before.correct} trên {drill.before.total}.</p>{/if}
        <div class="row"><Button onclick={() => (app.drill = null)}>Xong</Button></div>
    {/if}
</Panel>
