<script>
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'
    import Icon from '../components/Icon.svelte'

    let { topicId, question, i } = $props()
    let opened = $state(false)
    const graded = $derived(app.topicOf(topicId).listenAnswers?.[i])
</script>

<div class="listen-question">
    <h3>Câu hỏi {i + 1}</h3>
    <p>{question.question}</p>
    {#if opened || graded != null}
        <p><b>{question.answer}</b></p>
        <p class="muted">Bạn trả lời đúng không?</p>
        <div class="choices">
            {#each [['check', 'Đúng', true], ['x', 'Sai', false]] as [icon, label, value]}
                <button aria-pressed={graded === value} onclick={() => app.gradeListening(topicId, i, value)}><Icon name={icon} />{label}</button>
            {/each}
        </div>
    {:else}
        <Button kind="soft" onclick={() => (opened = true)}>Xem đáp án</Button>
    {/if}
</div>
