<script>
    // Đề của một câu nói hoặc viết: thông tin, câu hỏi
    let { item, hideText = false } = $props()
</script>

{#if item.scene}<p class="muted">Hình trong đề: <span lang="en">{item.scene}</span></p>{/if}
{#if item.intro}<p class="muted" lang="en">{item.intro}</p>{/if}
{#if item.info}<div class="exam-text" lang="en"><p>{item.info}</p></div>{/if}
{#if item.text && !hideText}<p class="prompt" lang="en">{item.text}</p>{/if}
{#if item.words}<p class="starters" lang="en">{#each item.words as word}<span>{word}</span>{/each}</p>{/if}
{#if item.task}<p class="prompt" lang="en">{item.task}</p>{/if}
