<script>
    import Button from './Button.svelte'
    let { title, hint, action, onaction, children } = $props()
</script>

<div class="narrow step-page">
    {#if title}<h2>{title}</h2>{/if}
    {#if hint}<p>{hint}</p>{/if}
    <div class="step-content">{@render children()}</div>
    <div class="step-foot"><Button kind="large wide" onclick={onaction}>{action}</Button></div>
</div>
