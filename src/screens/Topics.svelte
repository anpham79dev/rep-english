<script>
    import { app } from '../app.svelte.js'
    import { STATUS_LABELS } from '../lib/labels.js'
    import Button from '../components/Button.svelte'
    import PageHead from '../components/PageHead.svelte'
    import Panel from '../components/Panel.svelte'
    import Pips from '../components/Pips.svelte'
    import Thumb from '../components/Thumb.svelte'
</script>

<PageHead title="Nói 15 đề" note="Đã đạt {app.passedCount} đề. Một đề đạt khi nói đủ giờ ở ngày 3 mà bí tối đa 1 chỗ.">
    <Button kind="soft" icon="library" onclick={() => app.goTo('sentences')}>Câu đã lưu</Button>
</PageHead>

<Panel class="topic-list">
    {#each app.allTopics as t (t.id)}
        <button onclick={() => app.openTopic(t.id)}>
            <Thumb id={t.id} />
            <span class="topic-name"><b>{t.id}. {t.name}</b><small>{app.stuckLabel(t) || 'Ngữ pháp: ' + app.cardOf(t.id).name}</small></span>
            <Pips days={app.daysOf(t.id)} />
            <span class="badge {t.status}">{STATUS_LABELS[t.status]}</span>
        </button>
    {/each}
</Panel>
