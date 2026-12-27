<script>
    import { app } from '../app.svelte.js'
    import DayStrip from '../components/DayStrip.svelte'
    import Icon from '../components/Icon.svelte'
    import Panel from '../components/Panel.svelte'
    import Thumb from '../components/Thumb.svelte'

    const { topicId, day } = $derived(app.plan.session)
    const late = $derived(app.plan.lateCount)
    const steps = $derived(app.steps.map((s) => {
        const skipped = app.isSkipped(s.key)
        return { ...s, skipped, done: app.isStepDone(s.key) && !skipped, next: app.nextStep?.key === s.key }
    }))
</script>

<Panel class="today-panel">
    <div class="topic-head">
        <Thumb id={topicId} large />
        <div><p class="muted">Buổi nói hôm nay, đề {topicId} trên 15{late ? `, đang trễ ${late} buổi` : ''}</p><h2>{app.topicOf(topicId).name}</h2></div>
    </div>
    <DayStrip done={app.daysOf(topicId)} current={day} />
    {#if !app.nextStep}
        <p class="all-done"><Icon name="check" />{steps.some((s) => s.skipped) ? 'Đã đi hết buổi, còn bước bỏ qua' : 'Xong buổi hôm nay'}</p>
    {/if}
    <ol class="todo">
        {#each steps as { key, name, hint, minutes, done, skipped, next }, i (key)}
            <li><button class={{ done, skipped, next }} onclick={() => app.startSession(key)}>
                <i>{#if done}<Icon name="check" />{:else}{i + 1}{/if}</i>
                <span><b>{name}</b><small>{hint}</small></span>
                <small>{skipped ? 'Đã bỏ qua' : minutes + ' phút'}</small>
            </button></li>
        {/each}
    </ol>
</Panel>
