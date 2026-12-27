<script>
    import { app } from '../app.svelte.js'
    import { clock } from '../lib/format.js'
    import Button from '../components/Button.svelte'
    import TaskPrompt from '../components/TaskPrompt.svelte'

    const PHASES = { read: 'Đọc thông tin', listen: 'Nghe câu hỏi', prepare: 'Chuẩn bị', talk: 'Nói' }
    const SKIPS = { read: 'Đọc xong', listen: 'Bỏ qua phần đọc', prepare: 'Nói luôn', talk: 'Nói xong' }
    const task = $derived(app.task)
    const item = $derived(app.taskItem)
</script>

<div class="stage">
    {#if task.phase === 'ready'}
        <div>
            <h2>{app.taskName(task)}</h2>
            <p>{task.set.name}, {task.numbers.length} câu.</p>
            <ol class="numbered">
                <li><p>Mỗi câu có vài giây chuẩn bị, hết giờ app tự ghi âm.</p></li>
                <li><p>Hết giờ nói thì app tự sang câu sau. Nói xong sớm thì bấm Nói xong.</p></li>
                <li><p>Làm hết các câu thì gửi bản ghi cho Gemini chấm.</p></li>
            </ol>
            {#if task.error}<p class="error" role="alert">{task.error}</p>{/if}
        </div>
        <Button kind="large" icon="mic" onclick={() => app.startSpeaking()}>Bắt đầu</Button>
    {:else}
        <div>
            <h2>Câu {item.n}</h2>
            <p class="muted">{task.i + 1} trên {task.numbers.length}</p>
            <!-- Câu 8 đến 10 trong đề thật chỉ được nghe, không hiện chữ -->
            <TaskPrompt {item} hideText={item.n >= 8 && item.n <= 10} />
        </div>
        <div class="recorder">
            <p class="phase" role="status">{PHASES[task.phase]}</p>
            {#if task.phase !== 'listen'}<p class="clock">{clock(Math.max(0, task.left))}</p>{/if}
            {#if task.phase === 'talk'}<div class="wave" aria-hidden="true">{#each task.bars as { height }}<i class={{ on: height }} style:height={height ? height + '%' : null}></i>{/each}</div>{/if}
            <Button kind="large {task.phase === 'talk' ? '' : 'soft'}" icon={task.phase === 'talk' ? 'square' : undefined} onclick={() => app.skipPhase()}>{SKIPS[task.phase]}</Button>
        </div>
    {/if}
</div>
