<script>
    import { DAYS } from '../lib/labels.js'
    let { done = [], current } = $props()
</script>

<ol class="days" aria-label="Mỗi đề học trong 3 ngày">
    {#each DAYS as [name, goal], i}
        {const now = $derived(current === i + 1)}
        <li class={{ done: done[i], now }} aria-current={now ? 'step' : null}>
            <small>Ngày {i + 1}{now ? ', hôm nay' : ''}</small><b>{name}</b><p>{goal}</p>
        </li>
    {/each}
</ol>
