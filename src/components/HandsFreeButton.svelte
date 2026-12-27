<script>
    import { app } from '../app.svelte.js'
    import Button from './Button.svelte'
</script>

{#if app.hasVietVoice && app.handsFreeSentences.length}
    <Button kind="soft" icon="headphones" onclick={() => app.startHandsFree()}>Nghe, không cần chạm máy</Button>
{/if}
