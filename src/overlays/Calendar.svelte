<script>
    import { app } from '../app.svelte.js'
    import { shortDate } from '../lib/format.js'
    import { CALENDAR_LEGEND, SPECIAL_DAYS } from '../lib/labels.js'
    import Pips from '../components/Pips.svelte'
</script>

<div class="narrow">
    <h2>Lịch 12 tuần</h2>
    <p>Số lớn là đề, ba vạch là ngày thứ mấy của đề. Buổi sắp tới đã dời theo số buổi trễ.</p>
    <div class="calendar-grid">
        {#each ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'] as weekday}<small>{weekday}</small>{/each}
        {#each app.calendarDays as { date, kind, label, name, special } (date)}
            {const [topic, day] = $derived(label.split('.'))}
            <div class={[kind, { today: date === app.today }]} title={name}>
                <small>{shortDate(date)}</small>
                {#if topic}<b>{topic}</b>{:else}<em>{SPECIAL_DAYS[special] ?? ''}</em>{/if}
                {#if day}<Pips days={[1, 2, 3].map((d) => d <= day)} />{/if}
            </div>
        {/each}
    </div>
    <p class="legend">{#each Object.entries(CALENDAR_LEGEND) as [kind, name]}<span><i class={kind}></i>{name}</span>{/each}</p>
    <p class="muted small">Ôn: ôn câu cuối tuần. Bù: học bù buổi lỡ. Kiểm: ngày kiểm tra. Hẹn: hẹn nói với người khác. Code: ngày sửa app.</p>
</div>
