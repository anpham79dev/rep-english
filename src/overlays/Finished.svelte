<script>
    import { app } from '../app.svelte.js'
    import { clock } from '../lib/format.js'
    import { DAYS } from '../lib/labels.js'
    import Button from '../components/Button.svelte'
    import StepPage from '../components/StepPage.svelte'
    import Thumb from '../components/Thumb.svelte'

    const { topicId, day } = $derived(app.plan.session)
    const take = $derived(app.todayTake)
    const first = $derived(app.progressOf(topicId).first)
    const passed = $derived(app.justPassed)
    const next = $derived(app.upcomingSession)
</script>

<StepPage action="Về màn hình Hôm nay" onaction={() => app.close()}>
    <Thumb id={topicId} large />
    <h2>{app.isSkipped('send') ? 'Đã nói xong, còn phần Gemini' : 'Xong buổi hôm nay'}</h2>
    {#if take}
        <p>Bạn đã nói {clock(take.seconds)}{take.stuckCount != null ? `, bí ${take.stuckCount} chỗ.` : '. Bài này chưa được Gemini sửa.'}{day > 1 && first != null ? ` Ngày đầu bí ${first} chỗ.` : ''}</p>
    {/if}
    {#if app.isSkipped('send')}<div class="row"><Button kind="soft" icon="send" onclick={() => app.startSession('send')}>Nhờ Gemini sửa bây giờ</Button></div>{/if}
    {#if passed}
        <p>Đã đạt đề {passed.id}. Nghe thử hai bản để thấy mình khác ngày đầu.</p>
        <div class="row"><Button kind="soft" icon="play" onclick={() => app.playTake(passed.id, true)}>Ngày đầu</Button><Button kind="soft" icon="play" onclick={() => app.playTake(passed.id, false)}>Hôm nay</Button></div>
    {/if}
    {#if next}<p class="notice">Buổi sau: {app.topicOf(next.topicId).name}, ngày {next.day}. {DAYS[next.day - 1][1]}.</p>{/if}
</StepPage>
