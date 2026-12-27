<script>
    // Ba vạch là ba ngày của một đề
    let { days } = $props()
</script>

<span class="pips" role="img" aria-label="Đã nói {days.filter(Boolean).length} trên 3 ngày">{#each days as on}<i class={{ on }}></i>{/each}</span>
