<script>
    import Icon from './Icon.svelte'
    // kind: soft, plain, danger, large, wide, ghép nhiều cái được
    let { icon, kind = '', children, ...rest } = $props()
</script>

<button type="button" class="btn {kind}" {...rest}>{#if icon}<Icon name={icon} />{/if}{@render children()}</button>
