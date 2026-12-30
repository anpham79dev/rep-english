<script>
    // Các bộ đề nói hoặc viết, và những bài đã làm
    import { app } from '../app.svelte.js'
    import { minutesOf, taskGroups, taskScore } from '../lib/core.js'
    import { shortDate } from '../lib/format.js'
    import Button from '../components/Button.svelte'
    import Icon from '../components/Icon.svelte'
    import Panel from '../components/Panel.svelte'

    let { kind } = $props()
    const icon = $derived(kind === 'speaking' ? 'mic' : 'pencil')
    let limit = $state(6)
    const attempts = $derived(app.doneTasks.filter((t) => t.kind === kind))
    const scoreText = (t) => {
        const score = taskScore(t)
        return score ? `${score.got}/${score.max} điểm` : 'Chờ Gemini chấm'
    }
    const attemptOf = (set, numbers) => attempts.find((t) => t.setId === set.id && numbers.every((n) => t.numbers.includes(n)))
    // Bộ đã làm hết thì xuống cuối
    const isDone = (set) => taskGroups(set).every((g) => attemptOf(set, g.numbers))
    const sets = $derived(app.taskSets.filter((s) => s.kind === kind).sort((a, b) => isDone(a) - isDone(b)))
</script>

<p class="lead">{kind === 'speaking' ? 'Dạng câu và thời gian giống TOEIC Speaking. Không có câu tả ảnh. App tự đếm giờ, tự ghi âm từng câu.' : 'Hai dạng dài của TOEIC Writing: email và bài nêu ý kiến. Bài đang viết tự lưu, đóng lại vẫn còn.'} Làm xong thì nhờ Gemini chấm.</p>
<div class="sets">
    {#each sets.slice(0, limit) as set (set.id)}
        {const groups = $derived(taskGroups(set))}
        {const all = $derived(groups.flatMap((g) => g.numbers))}
        <Panel title={set.name}>
            {#each groups as { key, name, numbers, minutes } (key)}
                {const last = $derived(attemptOf(set, numbers))}
                <button class={['lesson-row', { done: last }]} onclick={() => app.openTask(set, numbers)}>
                    <Icon name={last ? 'check' : icon} /><span>{name}</span><small>{last ? 'Đã làm' : `${numbers.length} câu, ${minutes} phút`}</small><Icon name="chevron-right" />
                </button>
            {/each}
            <button class="lesson-row" onclick={() => app.openTask(set, all)}><Icon name="clipboard-check" /><span>Làm cả bộ</span><small>{all.length} câu, {minutesOf(groups)} phút</small><Icon name="chevron-right" /></button>
        </Panel>
    {/each}
</div>
{#if sets.length > limit}<div class="more"><Button kind="soft" onclick={() => (limit += 6)}>Xem thêm, còn {sets.length - limit} bộ</Button></div>{/if}
{#if attempts.length}
    <Panel title="Bài đã làm">
        {#each attempts.slice(0, 20) as t (t.id)}
            <button class="lesson-row" onclick={() => app.openTaskResult(t)}><span>{app.taskName(t)}<small class="under">{app.setOf(t)?.name}, ngày {shortDate(t.date)}</small></span><small>{scoreText(t)}</small><Icon name="chevron-right" /></button>
        {/each}
    </Panel>
{/if}
