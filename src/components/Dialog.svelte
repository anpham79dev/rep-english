<script>
    import { app } from '../app.svelte.js'
    import Button from './Button.svelte'
    const { title, message, action, cancel, danger } = $derived(app.dialog)
</script>

<div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title"><div>
    <h2 id="dialog-title">{title}</h2>
    <p>{message}</p>
    <div class="row">
        <Button kind="soft" {@attach (node) => node.focus()} onclick={() => app.resolveDialog(false)}>{cancel}</Button>
        <Button kind={danger ? 'danger' : ''} onclick={() => app.resolveDialog(true)}>{action}</Button>
    </div>
</div></div>
