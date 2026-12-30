<script>
    // Bài mẫu của đề: đọc, trả lời hai câu hỏi, xem từ mới
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'
    import Pair from '../components/Pair.svelte'
    import ReadingQuestion from './ReadingQuestion.svelte'

    let { topicId } = $props()
    const topic = $derived(app.topicOf(topicId))
</script>

{#if topic.isSample}<p class="hint">Đây là bài mẫu có sẵn. Dán câu trả lời của Gemini cho ngày 1 thì bạn có bài viết riêng cho đề này.</p>{/if}
<p class="passage" lang="en">{#each app.passageOf(topicId) as sentence, i}<span role="button" tabindex="0" class={{ reading: i === app.readingIndex }} onclick={() => app.playPassage(topicId, i)} onkeydown={(e) => e.key === 'Enter' && app.playPassage(topicId, i)}>{sentence}</span>{' '}{/each}</p>
<div class="row">
    {#if app.readingIndex < 0}<Button kind="soft" icon="volume-2" onclick={() => app.playPassage(topicId)}>Máy đọc cả bài</Button>{:else}<Button kind="soft" icon="square" onclick={() => app.stopPassage()}>Dừng</Button>{/if}
</div>
{#each topic.questions as question, i}<ReadingQuestion {topicId} {question} {i} />{/each}
<h3>4 từ mới</h3>
{#each topic.words as sentence}<Pair {sentence} />{/each}
