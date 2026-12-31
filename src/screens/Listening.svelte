<script>
    // Listening happens outside the app; only the result is noted
    import { app } from '../app.svelte.js'
    import Panel from '../components/Panel.svelte'

    let minutes = $state(20)
    let heard = $state('')
    const save = async (e) => {
        e.preventDefault()
        await app.saveListening(minutes, heard)
        heard = ''
    }
</script>

<Panel title="Ghi buổi nghe ngoài">
    <p>7 ngày qua bạn đã nghe {app.listenedThisWeek} phút.</p>
    <form onsubmit={save}>
        <label>Số phút đã nghe<input type="number" name="minutes" min="1" max="600" placeholder="20" required bind:value={minutes} /></label>
        <label>Cụm nghe sót, mỗi dòng một cụm<textarea rows="5" name="heard" placeholder="on behalf of = thay mặt cho" bind:value={heard}></textarea></label>
        <div class="row"><button type="submit" class="btn">Ghi lại</button></div>
    </form>
</Panel>
