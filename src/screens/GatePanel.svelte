<script>
    // Hai ngày kiểm tra: xem lại hai tuần đầu (17/1) và kiểm tra cuối (28/3)
    import { app } from '../app.svelte.js'
    import { clock } from '../lib/format.js'
    import Button from '../components/Button.svelte'
    import Panel from '../components/Panel.svelte'

    const gate = $derived(app.gate)
</script>

{#snippet stat(name, value, needed, total)}
    <div class={['gate-stat', { met: value >= needed }]}>
        <b>{value}</b>
        <p>{name}<small>Cần {needed} trên {total}{value >= needed ? ', đã qua' : `, còn thiếu ${needed - value}`}</small></p>
    </div>
{/snippet}

{#if app.isGate2}
    <Panel title="Kết quả hai tuần đầu">
        {@render stat('Ngày đã nói', gate.dayCount, 8, 14)}
        {@render stat('Đề giảm chỗ bí', gate.improvedCount, 2, 3)}
        {@render stat('Câu ngữ pháp nói được', gate.grammarCount, 8, 12)}
    </Panel>
{:else}
    <Panel title="Nói 5 đề, mỗi đề 2 phút">
        <p class="muted">Không ôn trước. Cần 4 đề còn 0 hoặc 1 chỗ bí.</p>
        {#each app.gate3Topics as { topicId, take } (topicId)}
            <p class="line"><span>{topicId}. {app.topicOf(topicId).name}</span>
                {#if take}<b>{take.stuckCount} bí, {clock(take.seconds)}</b>{:else}<Button kind="soft" icon="mic" onclick={() => app.openSpeak(topicId, 'recheck')}>Nói</Button>{/if}</p>
        {/each}
        {@render stat('Câu hiểu đúng ở 5 bài mẫu gần nhất', gate.listenCorrect, 8, gate.listenTotal)}
        <p>Làm lại bài kiểm tra 20 câu trên giấy. Cần đúng 16 câu và nhiều hơn lần đầu.</p>
    </Panel>
{/if}
