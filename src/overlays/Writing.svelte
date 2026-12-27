<script>
    import { app } from '../app.svelte.js'
    import { countWords, taskGroups } from '../lib/core.js'
    import { clock } from '../lib/format.js'
    import Button from '../components/Button.svelte'
    import TaskPrompt from '../components/TaskPrompt.svelte'

    const task = $derived(app.task)
    const item = $derived(app.taskItem)
    const text = $derived(task.texts[item.n] ?? '')
    const words = $derived(countWords(text))
    const minutes = $derived(taskGroups(task.set).filter((g) => g.numbers.some((n) => task.numbers.includes(n))).reduce((s, g) => s + g.minutes, 0))
    const goal = $derived(item.n < 6 ? 'Viết một câu, có đủ hai từ đã cho.' : item.n < 8 ? 'Trả lời email, làm đủ các yêu cầu.' : 'Nên viết từ 300 từ.')

    $effect(() => {
        const timer = setInterval(() => app.task.seconds++, 1000)
        return () => clearInterval(timer)
    })
</script>

<div class="exam-head"><h2>{app.taskName(task)}</h2><p class="muted">{task.set.name}{task.numbers.length > 1 ? `, câu ${task.i + 1} trên ${task.numbers.length}` : ''}</p></div>
<div class="exam-body split">
    <div><TaskPrompt {item} /></div>
    <div>
        {#key item.n}<textarea class="editor" rows={item.n < 6 ? 3 : 14} lang="en" name="writing" aria-label="Bài viết câu {item.n}" placeholder="Viết bằng tiếng Anh" value={text} oninput={(e) => app.writeText(item.n, e.target.value)} {@attach (node) => node.focus()}></textarea>{/key}
        <p class="line muted"><span>{goal}</span><b>{words} từ</b></p>
    </div>
</div>
<div class="exam-bar"><div class="bar">
    {#if task.i}<Button kind="soft" onclick={() => app.task.i--}>Câu trước</Button>{/if}
    <p><b>{clock(task.seconds)}</b><small>nên xong trong {minutes} phút</small></p>
    {#if task.i < task.numbers.length - 1}<Button onclick={() => app.task.i++}>Câu sau</Button>{:else}<Button onclick={() => app.submitWriting()}>Nộp bài</Button>{/if}
</div></div>
