<script>
    let { items } = $props()
</script>

{#each items as { wrong, right, vi }}<p class="correction" lang="en"><s>{wrong}</s><b>{right}</b><small lang="vi">{vi}</small></p>{/each}
