<script>
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'

    const review = $derived(app.review)
    const card = $derived(app.reviewCard)
    const missed = $derived(review.heard?.some((w) => w.missed))
</script>

<div class="stage">
    {#if card}
        <p class="muted">Câu {review.i + 1} trên {review.cards.length}. Nói câu này bằng tiếng Anh, rồi xem đáp án.</p>
        <div class="card">
            <p class="front">{card.vi}</p>
            {#if review.flipped}
                <div class="answer">
                    <p lang="en">{#each review.heard ?? [{ word: card.en }] as { word, missed }}<span class={{ misheard: missed }}>{word}</span>{/each}</p>
                    {#if review.heard}<small>{missed ? 'Từ gạch chân là từ máy không nghe ra. Chỉ để tham khảo.' : 'Máy nghe ra hết.'}</small>{/if}
                    {#if card.family}<small>{card.family}</small>{/if}
                    <Button kind="plain" icon="volume-2" onclick={() => app.speakSentence(card.en)}>Nghe</Button>
                </div>
            {/if}
            {#if review.error}<p class="error" role="alert">{review.error}</p>{/if}
        </div>
        <div class="actions">
            {#if !review.flipped}
                {#if app.canListen}<Button kind="large soft" icon="ear" disabled={review.listening} onclick={() => app.trySpeaking()}>{review.listening ? 'Đang nghe' : 'Nói thử'}</Button>{/if}
                <Button kind="large" onclick={() => app.flipCard()}>Xem đáp án</Button>
            {:else if review.graded}
                <Button kind="large soft" onclick={() => app.gradeCard(false)}>Chưa nói được</Button>
                <Button kind="large" onclick={() => app.gradeCard(true)}>Nói được</Button>
            {:else}
                <Button kind="large" onclick={() => app.nextCard()}>Câu kế</Button>
            {/if}
        </div>
    {:else}
        <div class="card">
            <h2>Xong {review.cards.length} câu</h2>
            <Button kind="large" onclick={() => (app.inSession ? app.finishStep(review.step) : app.close())}>{app.inSession ? 'Tiếp tục' : 'Xong'}</Button>
        </div>
    {/if}
</div>
