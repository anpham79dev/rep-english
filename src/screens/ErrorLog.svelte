<script>
    import { app } from '../app.svelte.js'
    import { shortDate } from '../lib/format.js'
    import Button from '../components/Button.svelte'
    import Panel from '../components/Panel.svelte'
    import Player from '../components/Player.svelte'

    const GROUPS = [['wrong', 'Đang hay sai'], ['lucky', 'Đúng nhờ may'], ['better', 'Đang giảm'], ['few', 'Chưa đủ để biết'], ['done', 'Đã hết']]
    const LEVELS = ['Chưa gặp đúng', 'Nhận ra', 'Nói được khi được nhắc', 'Tự bật ra']
</script>

{#if app.drill}
    <Player />
{:else if app.errorRows.length}
    <div class="row"><Button icon="layers" onclick={() => app.startDrill()}>Luyện 5 câu từ lỗi của bạn</Button></div>
    {#each GROUPS as [group, title] (group)}
        {const rows = $derived(app.errorRows.filter((row) => row.group === group))}
        {#if rows.length}
            <Panel {title}>
                {#each rows as row (row.point)}
                    <details>
                        <summary><span>{app.pointName(row.point)}<small class="muted">Sai {row.wrong} trên {row.seen} lần. {LEVELS[row.level]}</small></span></summary>
                        <ul class="wrong-list">
                            {#each row.mistakes.slice(0, 5) as m}<li><s lang="en">{m.wrong}</s><b lang="en">{m.right}</b><small>{m.vi} ({shortDate(m.date)})</small></li>{/each}
                        </ul>
                        <div class="row">
                            {#if row.mistakes.length}<Button kind="soft" onclick={() => app.startDrill([row])}>Luyện điểm này</Button>{/if}
                            {#if row.point.startsWith('grammar:')}<Button kind="plain" onclick={() => app.goToLesson(+row.point.split(':')[1])}>Mở bài ngữ pháp</Button>{/if}
                        </div>
                    </details>
                {/each}
            </Panel>
        {/if}
    {/each}
{:else}
    <Panel title="Sổ lỗi còn trống">
        <p>Câu sai khi làm đề, làm trắc nghiệm và câu Gemini sửa cho bạn sẽ gom về đây theo từng điểm.</p>
    </Panel>
{/if}
