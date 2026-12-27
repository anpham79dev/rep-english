<script>
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'
    import Icon from '../components/Icon.svelte'

    const quiz = $derived(app.quiz)
    const question = $derived(app.currentQuestion)
    const answered = $derived(quiz?.picked != null)
</script>

{#if question}
    {const [before, after] = $derived(question.text.split('[...]'))}
    <p class="muted">Câu {quiz.i + 1} trên {quiz.questions.length}</p>
    <p class="big-sentence" lang="en">{before}<mark>{answered ? question.options[question.answer] : '\u00a0'}</mark>{after}</p>
    <div class="options">
        {#each question.options as option, j}
            {const right = $derived(answered && j === question.answer)}
            {const wrong = $derived(quiz.picked === j && !right)}
            <button lang="en" disabled={answered} class={{ right, wrong }} onclick={() => app.answerQuestion(j)}>{option}{#if right || wrong}<Icon name={right ? 'check' : 'x'} />{/if}</button>
        {/each}
    </div>
    {#if answered}
        <p>{question.explanation}</p>
        {#if question.translation}<p class="muted">{question.translation}</p>{/if}
        <div class="row"><Button onclick={() => app.nextQuestion()}>Câu tiếp</Button><Button kind="plain" onclick={() => app.discardQuestion()}>Bỏ câu này</Button></div>
        <p class="muted small">{question.source}</p>
    {/if}
{:else if quiz}
    <p class="big-sentence">Đúng {quiz.correct} trên {quiz.questions.length} câu</p>
    {#if app.openedLesson || app.quizStats.wrongNow.length}<Button onclick={() => app.startQuiz()}>Làm lượt nữa</Button>{/if}
{:else}
    {const hasQuestions = $derived(app.lessonQuestions.length > 0)}
    {#if !hasQuestions}<p>Bài này chưa có câu nào. Lấy bài mới từ Gemini, hoặc làm bài ở link Luyện thêm.</p>{/if}
    <div class="row">
        {#if hasQuestions}<Button onclick={() => app.startQuiz()}>Làm {Math.min(10, app.lessonQuestions.length)} câu</Button>{/if}
        <Button kind="soft" icon="list-plus" onclick={() => app.getNewQuestions(app.openedLesson.id)}>Lấy bài mới</Button>
    </div>
{/if}
