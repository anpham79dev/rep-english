<script>
    let { title, class: className = '', children } = $props()
</script>

<div class="panel {className}">
    {#if title}<h2>{title}</h2>{/if}
    {@render children()}
</div>
