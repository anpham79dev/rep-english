<script>
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'

    const { items, i, revealed, playing } = $derived(app.handsFree)
</script>

<div class="stage">
    <p class="muted">Câu {i + 1} trên {items.length}</p>
    <div class="card">
        <p class="front">{items[i].vi}</p>
        <div class="answer"><p class={{ muted: !revealed }}>{revealed ? items[i].en : 'Đến lượt bạn nói'}</p></div>
    </div>
    <div class="actions"><Button kind="large" icon={playing ? 'pause' : 'play'} onclick={() => (playing ? app.pauseHandsFree() : app.startHandsFree(i))}>{playing ? 'Tạm dừng' : 'Phát tiếp'}</Button></div>
</div>
