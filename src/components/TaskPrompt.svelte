<script>
    // Đề của một câu nói hoặc viết: ảnh, thông tin, câu hỏi
    import { app } from '../app.svelte.js'
    let { item, hideText = false } = $props()
    const src = $derived(item.stored ? app.pictures[item.stored] : item.image && 'content/photos/' + item.image)
</script>

{#if src}<img class="photo" {src} alt={item.scene} />{/if}
{#if item.intro}<p class="muted" lang="en">{item.intro}</p>{/if}
{#if item.info}<div class="exam-text" lang="en"><p>{item.info}</p></div>{/if}
{#if item.text && !hideText}<p class="prompt" lang="en">{item.text}</p>{/if}
{#if item.words}<p class="starters" lang="en">{#each item.words as word}<span>{word}</span>{/each}</p>{/if}
{#if item.task}<p class="prompt" lang="en">{item.task}</p>{/if}
