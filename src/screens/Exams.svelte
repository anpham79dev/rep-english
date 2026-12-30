<script>
    import { app } from '../app.svelte.js'
    import { EXAM_TABS } from '../lib/labels.js'
    import Button from '../components/Button.svelte'
    import PageHead from '../components/PageHead.svelte'
    import ExamList from './ExamList.svelte'
    import TaskList from './TaskList.svelte'

    const canCrawl = import.meta.env.DEV
</script>

<PageHead title="Luyện đề">
    {#if app.examTab === 'reading'}
        {#if canCrawl}<Button kind="soft" icon="download" disabled={app.crawling} onclick={() => app.crawlExams()}>{app.crawling ? 'Đang cào' : 'Cào đề'}</Button>{/if}
        <Button icon="list-plus" onclick={() => app.openTestForm()}>Thêm đề</Button>
    {:else if canCrawl}
        <Button kind="soft" icon="download" disabled={app.crawling} onclick={() => app.crawlTasks()}>{app.crawling ? 'Đang cào' : 'Cào đề mẫu ETS'}</Button>
    {/if}
    {#snippet tabs()}
        <div class="tabs">
            {#each EXAM_TABS as [key, name] (key)}<button aria-current={app.examTab === key ? 'true' : null} onclick={() => (app.examTab = key)}>{name}</button>{/each}
        </div>
    {/snippet}
</PageHead>

{#if app.examTab === 'reading'}<ExamList />
{:else}<TaskList kind={app.examTab} />{/if}
