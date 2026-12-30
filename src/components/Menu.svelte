<script>
    // Thanh bên trên máy tính, hàng tab dưới đáy trên điện thoại
    import { app } from '../app.svelte.js'
    import { SCREENS } from '../lib/labels.js'
    import Icon from './Icon.svelte'
</script>

<nav aria-label="Các màn hình">
    <strong class="brand"><img src="assets/icon-192.png" alt="" /><span>EnglishGym</span></strong>
    {#each SCREENS as [key, name, icon, group] (key)}
        {#if group}<p class="menu-group">{group}</p>{/if}
        <button class="to-{key}" title={app.look.folded ? name : null} aria-current={app.screen === key ? 'page' : null} onclick={() => app.goTo(key)}><Icon name={icon} /><span>{name}</span></button>
    {/each}
    <button class="menu-guide" title={app.look.folded ? 'Cách dùng' : null} onclick={() => (app.overlay = 'guide')}><Icon name="circle-help" /><span>Cách dùng</span></button>
</nav>
