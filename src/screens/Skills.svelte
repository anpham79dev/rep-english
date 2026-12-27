<script>
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'
    import Icon from '../components/Icon.svelte'
    import Panel from '../components/Panel.svelte'

    // Việc đầu tiên chưa xong là nút chính
    const next = $derived(app.skills.find((s) => !s.done)?.key)
</script>

<div class="skills">
    {#each app.skills as { key, name, icon, done, title, note, minutes, action, run } (key)}
        <Panel class={done ? 'done' : ''}>
            <span class="mark"><Icon name={done ? 'check' : icon} /></span>
            <p class="muted small">{name}{done ? ', xong hôm nay' : minutes ? `, khoảng ${minutes} phút` : ''}</p>
            <h2>{title}</h2>
            <p class="muted small">{note}</p>
            <Button kind={key === next ? '' : 'soft'} onclick={run}>{done ? 'Làm thêm' : action}</Button>
        </Panel>
    {/each}
</div>
