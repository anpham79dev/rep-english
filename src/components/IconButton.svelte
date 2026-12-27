<script>
    import Icon from './Icon.svelte'
    let { icon, label, ...rest } = $props()
</script>

<button type="button" class="icon-btn" aria-label={label} {...rest}><Icon name={icon} /></button>
