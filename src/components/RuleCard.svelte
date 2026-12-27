<script>
    import { capitalize } from '../lib/format.js'
    import LinkRow from './LinkRow.svelte'
    let { card } = $props()
    const rows = $derived([['Công thức', card.formula, 'formula'], ['Dùng khi', card.usage], ['Hay sai', card.pitfall, 'pitfall'], ['Cần nhớ', card.note]].filter(([, text]) => text))
</script>

<dl class="rules">
    {#each rows as [name, text, kind]}<dt class={kind}>{name}</dt><dd class={kind}>{capitalize(text)}</dd>{/each}
    {#if card.link.length}<dt>Luyện thêm</dt><dd>{#each card.link as [name, href]}<LinkRow icon="external-link" {href}>{capitalize(name)}</LinkRow>{/each}</dd>{/if}
</dl>
