<script>
    import { app } from '../app.svelte.js'
    import Icon from '../components/Icon.svelte'
    import Panel from '../components/Panel.svelte'
</script>

<p class="lead">Nghe một câu, gõ lại, app chỉ ra từ nghe sót. Nghỉ giữa chừng thì lần sau làm tiếp từ câu đó.</p>
<div class="groups">
    {#each app.dictationSources as { title, items } (title)}
        <Panel {title}>
            {#each items as source (source.id)}
                {const last = $derived(app.doneTasks.find((t) => t.sourceId === source.id))}
                <button class="lesson-row" onclick={() => app.openDictation(source)}>
                    <Icon name="headphones" /><span>{source.title}</span>
                    <small>{last ? `Đúng ${Math.round((last.right / last.total) * 100)}%${last.at ? `, câu ${last.at + 1}/${source.lines.length}` : ''}` : `${source.lines.length} câu`}</small><Icon name="chevron-right" />
                </button>
            {/each}
        </Panel>
    {/each}
</div>
