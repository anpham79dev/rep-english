<script>
    import { app } from '../app.svelte.js'
    import { EXAM_TABS } from '../lib/labels.js'
    import Button from '../components/Button.svelte'
    import DictationList from './DictationList.svelte'
    import ExamList from './ExamList.svelte'
    import TaskList from './TaskList.svelte'

    const canCrawl = import.meta.env.DEV
</script>

<header class="page-head"><h1>Luyện đề</h1>
    <div class="head-actions">
        {#if app.examTab === 'lr'}
            {#if canCrawl}<Button kind="soft" icon="download" disabled={app.crawling} onclick={() => app.crawlExams()}>{app.crawling ? 'Đang cào' : 'Cào đề'}</Button>{/if}
            <Button icon="list-plus" onclick={() => app.openTestForm()}>Thêm đề</Button>
        {:else if canCrawl && app.examTab !== 'dictation'}
            <Button kind="soft" icon="download" disabled={app.crawling} onclick={() => app.crawlTasks()}>{app.crawling ? 'Đang cào' : 'Cào đề mẫu ETS'}</Button>
        {/if}
    </div>
</header>

<div class="tabs">
    {#each EXAM_TABS as [key, name] (key)}<button aria-current={app.examTab === key ? 'true' : null} onclick={() => (app.examTab = key)}>{name}</button>{/each}
</div>

{#if app.examTab === 'lr'}<ExamList />
{:else if app.examTab === 'dictation'}<DictationList />
{:else}<TaskList kind={app.examTab} />{/if}
