<script>
    let { bars } = $props()
</script>

<div class="wave" aria-hidden="true">{#each bars as { height, stuck }}<i class={{ on: height, stuck }} style:height={height ? height + '%' : null}></i>{/each}</div>
