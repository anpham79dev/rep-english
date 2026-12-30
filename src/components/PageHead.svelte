<script>
    // Đầu mỗi màn: icon, tên màn, các nút, hàng tab nếu có
    import { app } from '../app.svelte.js'
    import { SCREENS } from '../lib/labels.js'
    import Icon from './Icon.svelte'
    let { title, note, children, tabs } = $props()
    const icon = $derived(SCREENS.find(([key]) => key === app.screen)[2])
</script>

<header class={['page-head', { banded: tabs }]}>
    <div class="head-line">
        <h1><span class="mark"><Icon name={icon} /></span>{title}</h1>
        {#if children}<div class="head-actions">{@render children()}</div>{/if}
    </div>
    {#if note}<p>{note}</p>{/if}
    {@render tabs?.()}
</header>
