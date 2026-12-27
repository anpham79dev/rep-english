<script>
    // Ngày không có buổi học: chưa bắt đầu, nghỉ, bù, kiểm tra hoặc đã học hết
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'
    import DayStrip from '../components/DayStrip.svelte'
    import HandsFreeButton from '../components/HandsFreeButton.svelte'
    import Panel from '../components/Panel.svelte'

    const { kind, name, lateCount } = $derived(app.plan)
    const isNew = $derived(!app.spokenTakes.length)
    const due = $derived(app.dueToday)
    const title = $derived({ notStarted: 'Lịch bắt đầu ngày 4/1', finished: 'Đã học hết 45 buổi' }[kind] ?? name)
    const note = $derived.by(() => {
        if (kind !== 'notStarted') return lateCount ? `Đang trễ ${lateCount} buổi.` : 'Hôm nay không có buổi mới.'
        return isNew ? 'Học sớm cũng được, buổi nào nói rồi thì tính là đã học. Mỗi đề nói học trong 3 ngày.' : 'Bạn đang học sớm hơn lịch. Buổi nào đã học thì không phải học lại.'
    })
</script>

<Panel {title} class="today-panel">
    <p class="muted">{note}</p>
    <div class="row">
        {#if due.length}<Button kind="soft" icon="layers" onclick={() => app.openReview(due, true)}>Ôn {due.length} câu</Button>{/if}
        {#if isNew}<Button kind="soft" icon="mic" onclick={() => app.openSpeak(1, 1, { persist: false, trial: true })}>Nói thử, không lưu</Button>{/if}
        <HandsFreeButton />
    </div>
    {#if isNew}<DayStrip />{/if}
</Panel>
