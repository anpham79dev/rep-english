<script>
    // Một câu Việt và Anh, bấm để nghe
    import { app } from '../app.svelte.js'
    import Icon from './Icon.svelte'
    let { sentence } = $props()
</script>

<button class="pair" onclick={() => app.speakSentence(sentence.en)}>
    <span><small>{sentence.vi}</small><b lang="en">{sentence.en}</b>{#if sentence.family}<small lang="en">{sentence.family}</small>{/if}</span>
    <Icon name="volume-2" />
</button>
