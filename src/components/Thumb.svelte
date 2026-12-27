<script module>
    // Màu nền của từng đề, chỉ để nhận ra đề, không mang nghĩa trạng thái
    const TONES = [0, 1, 2, 3, 4, 2, 3, 4, 0, 1, 4, 0, 1, 2, 3]
</script>

<script>
    import Icon from './Icon.svelte'
    let { id, large = false } = $props()
</script>

<!-- Câu gặp trong đề không thuộc đề nói nào nên không có tranh -->
{#if id}<span class={['thumb', 'tone' + TONES[id - 1], { large }]} aria-hidden="true"><svg><use href="assets/posters.svg#poster-{id}" /></svg></span>
{:else}<span class="thumb plain"><Icon name="book-open" /></span>{/if}
