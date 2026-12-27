<script>
    import { app } from '../app.svelte.js'
    import { clock } from '../lib/format.js'
    import Button from '../components/Button.svelte'
    import Pair from '../components/Pair.svelte'
    import RuleCard from '../components/RuleCard.svelte'
    import StepPage from '../components/StepPage.svelte'
    import Passage from './Passage.svelte'

    const key = $derived(app.stepKey)
    const topicId = $derived(app.plan.session?.topicId)
    const title = $derived({ send: 'Gemini sửa cho bạn', speak: 'Bài nói hôm nay' }[key] ?? app.currentStep?.name)
    const hint = $derived(['send', 'speak'].includes(key) ? '' : app.currentStep?.hint)
    const take = $derived(app.savedTake)
</script>

<StepPage {title} {hint} action={app.inSession ? 'Tiếp tục' : 'Xong'} onaction={() => (app.inSession ? app.finishStep() : app.close())}>
    {#if key === 'card'}
        <RuleCard card={app.cardOf(topicId)} />
    {:else if key === 'listen' || key === 'read'}
        {#key key}<Passage {topicId} reading={key === 'read'} />{/key}
    {:else if key === 'speak' && app.todayTake}
        {const { seconds, stuckCount } = $derived(app.todayTake)}
        <p>Đã nói {clock(seconds)}{stuckCount != null ? `, bí ${stuckCount} chỗ` : ''}.</p>
        <div class="row">
            <Button kind="soft" icon="play" onclick={() => app.playTake(topicId, false)}>Nghe lại</Button>
            <Button kind="plain" icon="trash-2" onclick={() => app.discardTake(app.todayTake)}>Xoá để nói lại</Button>
        </div>
    {:else if key === 'send' && take}
        <p>{take.stuckCount ? `Bạn bí ${take.stuckCount} chỗ. Xem kỹ các câu dưới đây, bấm vào câu để nghe.` : 'Bạn không bí chỗ nào.'}</p>
        {#if take.mistakes?.length}
            <h3>Lỗi ngữ pháp</h3>
            {#each take.mistakes as { wrong, right, vi }}<div class="correction" lang="en"><s>{wrong}</s><b>{right}</b><small lang="vi">{vi}</small></div>{/each}
        {/if}
        {#if take.sentences?.length}
            <h3>Câu bạn đã bí</h3>
            {#each take.sentences as sentence}<Pair {sentence} />{/each}
        {/if}
        <Button kind="plain" icon="clipboard-paste" onclick={() => app.openSend(take)}>Dán lại câu trả lời khác</Button>
    {:else}
        <p class="notice">Hiện chưa có câu nào để ôn.</p>
    {/if}
</StepPage>
