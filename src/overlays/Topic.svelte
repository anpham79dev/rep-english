<script>
    import { app } from '../app.svelte.js'
    import { SPARE_TOPICS } from '../lib/grammar.js'
    import { STATUS_LABELS } from '../lib/labels.js'
    import Button from '../components/Button.svelte'
    import Thumb from '../components/Thumb.svelte'

    const topic = $derived(app.allTopics[app.openTopicId - 1])
    const isNew = $derived(topic.status === 'new')
    const spare = $derived(SPARE_TOPICS.find(([name]) => name === topic.name)?.[0] ?? '')
</script>

<div class="narrow">
    <Thumb id={topic.id} large />
    <h2>{topic.id}. {topic.name}</h2>
    <p class="muted">{STATUS_LABELS[topic.status]}. Ngữ pháp: {app.cardOf(topic.id).name}.</p>
    {#if !isNew}
        <ol class="history">{#each app.historyOf(topic.id) as t (t.id)}<li><b>{t.label}</b><span>{t.date}</span><span>nói {t.length}</span><span>{t.stuck}</span></li>{/each}</ol>
        <div class="row">
            <Button icon="play" onclick={() => app.playTake(topic.id, true)}>Nghe lần đầu</Button>
            <Button kind="soft" icon="play" onclick={() => app.playTake(topic.id, false)}>Nghe lần mới nhất</Button>
        </div>
    {/if}
    <h3>Nói về những gì</h3>
    <ul>{#each app.hintsOf(topic.id).questions as question}<li>{question}</li>{/each}</ul>
    {#if isNew}
        <label>Không có chuyện để kể thì đổi đề, ngữ pháp giữ nguyên.
            <select name="spare-topic" value={spare} onchange={(e) => app.swapTopic(topic.id, e.currentTarget.value)}>
                <option value="">Đề gốc</option>
                {#each SPARE_TOPICS as [name]}<option value={name}>{name}</option>{/each}
            </select></label>
    {/if}
</div>
