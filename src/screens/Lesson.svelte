<script>
    import { app } from '../app.svelte.js'
    import { CORE_RULES, WORD_TYPES } from '../lib/grammar.js'
    import Button from '../components/Button.svelte'
    import Panel from '../components/Panel.svelte'
    import RuleCard from '../components/RuleCard.svelte'
    import Quiz from './Quiz.svelte'
    import QuizDraft from './QuizDraft.svelte'

    const id = $derived(app.openedLesson.id)
    const card = $derived(app.cardOf(id))
</script>

<Panel class="narrow">
    <Button kind="plain back" icon="arrow-left" onclick={() => (app.openedLesson = null)}>Tất cả bài</Button>
    <h1>{card.name}</h1>
    {#if id === 16}
        <ol class="numbered">{#each CORE_RULES as { name, detail }}<li><h3>{name}</h3><p>{detail}</p></li>{/each}</ol>
        <dl class="rules">{#each WORD_TYPES as [name, endings, examples]}<dt>{name}</dt><dd>Đuôi: {endings}<br /><span lang="en">{examples}</span></dd>{/each}</dl>
    {/if}
    <RuleCard {card} />
    {#if card.examples.length}<Button kind="soft" icon="mic" onclick={() => app.openGrammarDrill(id)}>Luyện nói 4 câu</Button>{/if}
    <div class="section">
        <h3>Trắc nghiệm</h3>
        <Quiz />
    </div>
    {#if app.quizDraft?.lesson === id}<QuizDraft />{/if}
</Panel>
