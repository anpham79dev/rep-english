<script>
    import { app } from '../app.svelte.js'
    import { clock } from '../lib/format.js'
    import Button from '../components/Button.svelte'
    import Icon from '../components/Icon.svelte'

    const rec = $derived(app.recording)
    const hints = $derived(app.hintsOf(rec.topicId))
    const corrected = $derived(rec.persist || rec.trial ? [] : (app.todayTake?.sentences ?? []))
    const countsStuck = $derived(rec.persist && [2, 'recheck'].includes(rec.kind))
    const hint = $derived.by(() => {
        if (rec.trial) return 'Nói thử cho quen, không lưu gì. Quên từ nào thì nói từ đó bằng tiếng Việt.'
        return app.inSession ? app.currentStep?.hint : 'Nói lại đề này, không nhìn bài. Quên từ thì bấm nút Bí.'
    })
</script>

<div class="stage">
    <div>
        <h2>{app.topicOf(rec.topicId).name}</h2>
        <p>{hint}</p>
        {#if corrected.length}
            <h3>Câu vừa sửa</h3>
            <ul lang="en">{#each corrected as { en }}<li>{en}</li>{/each}</ul>
        {/if}
        <details open={rec.kind === 1}>
            <summary>Gợi ý để nói<Icon name="chevron-down" /></summary>
            <ul>{#each hints.questions as question}<li>{question}</li>{/each}</ul>
            <p class="starters" lang="en">{#each hints.starters as starter}<span>{starter}</span>{/each}</p>
        </details>
    </div>
    <div class="recorder">
        <p class="clock">{clock(rec.maxSeconds - rec.seconds)}</p>
        {#if rec.active || rec.seconds}
            <div class="wave" aria-hidden="true">{#each rec.bars as { height, stuck }}<i class={{ on: height, stuck }} style:height={height ? height + '%' : null}></i>{/each}</div>
        {/if}
        {#if rec.error}<p class="error" role="alert">{rec.error}</p>{/if}
        {#if rec.active}
            {#if countsStuck}<button class="stuck-btn" onclick={() => app.markStuck()}><Icon name="hand" />{rec.stuckCount ? `Bí ${rec.stuckCount} chỗ` : 'Bí, bấm vào đây'}</button>{/if}
            <Button kind="large soft" icon="square" onclick={() => app.stopRecording()}>Nói xong</Button>
        {:else if rec.playback}
            <Button kind="large" icon="play" onclick={() => app.play(rec.playback)}>Nghe lại</Button>
            <Button kind="large soft" icon="mic" onclick={() => app.startRecording()}>Nói lại</Button>
            <Button kind="large plain" onclick={() => app.close()}>Xong</Button>
        {:else}
            <Button kind="large" icon="mic" onclick={() => app.startRecording()}>Bấm để nói</Button>
        {/if}
    </div>
</div>
