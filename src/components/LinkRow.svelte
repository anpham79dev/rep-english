<script>
    import Icon from './Icon.svelte'
    let { icon, href, onclick, children } = $props()
    const link = { target: '_blank', rel: 'noopener' }
</script>

<svelte:element this={href ? 'a' : onclick ? 'button' : 'p'} class="link-row" {href} {...href && link} {onclick}><Icon name={icon} /><span>{@render children()}</span></svelte:element>
