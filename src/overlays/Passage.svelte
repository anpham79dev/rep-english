<script>
    // Bài mẫu của đề: lúc nghe thì giấu chữ, lúc đọc thì hiện chữ và từ mới
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'
    import Pair from '../components/Pair.svelte'
    import ListenQuestion from './ListenQuestion.svelte'

    let { topicId, reading } = $props()
    let showText = $state(false)
    const topic = $derived(app.topicOf(topicId))
</script>

{#if topic.isSample}<p class="hint">Đây là bài mẫu có sẵn. Dán câu trả lời của Gemini cho ngày 1 thì bạn có bài viết riêng cho đề này.</p>{/if}
<div class="row">
    {#if app.readingIndex < 0}<Button icon="play" onclick={() => app.playPassage(topicId)}>Nghe bài</Button>{:else}<Button icon="square" onclick={() => app.stopPassage()}>Dừng</Button>{/if}
    {#if !reading}<Button kind="plain" icon={showText ? 'eye-off' : 'eye'} onclick={() => (showText = !showText)}>{showText ? 'Giấu chữ' : 'Hiện chữ'}</Button>{/if}
</div>
{#if reading || showText}
    <p class="passage" lang="en">{#each app.passageOf(topicId) as sentence, i}<span role="button" tabindex="0" class={{ reading: i === app.readingIndex }} onclick={() => app.playPassage(topicId, i)} onkeydown={(e) => e.key === 'Enter' && app.playPassage(topicId, i)}>{sentence}</span>{' '}{/each}</p>
{/if}
{#if reading}
    <h3>4 từ mới</h3>
    {#each topic.words as sentence}<Pair {sentence} />{/each}
{:else if app.plan.session.day === 2}
    {#each topic.questions as question, i}<ListenQuestion {topicId} {question} {i} />{/each}
{/if}
