<script>
    import { app } from '../app.svelte.js'
    import { LESSON_GROUPS } from '../lib/grammar.js'
    import Button from '../components/Button.svelte'
    import PageHead from '../components/PageHead.svelte'
    import Icon from '../components/Icon.svelte'
    import Panel from '../components/Panel.svelte'
    import Crawl from './Crawl.svelte'
    import Lesson from './Lesson.svelte'

    app.loadQuestionCounts()
    const note = (id) => {
        const count = app.questionCounts[id]
        return app.accuracy(id) != null ? `Đúng ${app.accuracy(id)}%` : count ? count + ' câu' : 'Chưa có câu'
    }
</script>

{#if app.openedLesson}
    <Lesson />
{:else}
    <PageHead title="Ngữ pháp"><Button kind="soft" icon="list-plus" onclick={() => app.getNewQuestions()}>Lấy bài mới</Button></PageHead>
    {#if import.meta.env.DEV}<Crawl />{/if}
    <div class="groups">
        {#each LESSON_GROUPS as [name, ids] (name)}
            <Panel title={name}>
                {#each ids as id (id)}<button class="lesson-row" onclick={() => app.openLesson(id)}><span>{app.cardOf(id).name}</span><small>{note(id)}</small><Icon name="chevron-right" /></button>{/each}
            </Panel>
        {/each}
    </div>
    <p class="muted small">Bài học từ VOA Learning English và Rep English. Câu luyện từ Tatoeba (CC BY) và câu TOEIC do Rep English biên soạn.</p>
{/if}
