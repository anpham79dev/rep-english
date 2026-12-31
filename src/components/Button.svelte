<script>
    import Icon from './Icon.svelte'
    let { icon, kind = '', children, ...rest } = $props()
</script>

<button type="button" class="btn {kind}" {...rest}>{#if icon}<Icon name={icon} />{/if}{@render children()}</button>
