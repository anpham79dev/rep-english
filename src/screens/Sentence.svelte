<script>
    import { app } from '../app.svelte.js'
    import { SENTENCE_KINDS } from '../lib/labels.js'
    import { wordsOf, youglish } from '../lib/format.js'
    import Button from '../components/Button.svelte'
    import IconButton from '../components/IconButton.svelte'
    import Thumb from '../components/Thumb.svelte'

    let { sentence: s } = $props()
    let editing = $state(false)
    let draft = $state({})

    function edit() {
        draft = { vi: s.vi, en: s.en }
        editing = true
    }
    function submit(e) {
        e.preventDefault()
        app.updateSentence(s, { vi: draft.vi.trim(), en: draft.en.trim() })
        editing = false
    }
</script>

<article class={{ 'hidden-item': s.hidden }}>
    <Thumb id={s.topicId} />
    {#if editing}
        <form onsubmit={submit}>
            <label>Tiếng Anh <input name="en" placeholder="Câu tiếng Anh" bind:value={draft.en} required /></label>
            <label>Tiếng Việt <input name="vi" placeholder="Nghĩa tiếng Việt" bind:value={draft.vi} required /></label>
            <div class="row"><Button type="submit">Lưu</Button><Button kind="plain" onclick={() => (editing = false)}>Huỷ</Button></div>
        </form>
    {:else}
        <div>
            <p class="en" lang="en">{#each wordsOf(s.en) as { word, lookup }}<a href={youglish(lookup)} target="_blank" rel="noopener" title="Nghe người thật nói từ này">{word}</a>{/each}</p>
            <p>{s.vi}</p>
            <footer>
                <small>{[SENTENCE_KINDS[s.kind], app.dueLabel(s), s.family].filter(Boolean).join('. ')}</small>
                <IconButton icon="volume-2" label="Nghe" onclick={() => app.speakSentence(s.en)} />
                <IconButton icon="pencil" label="Sửa" onclick={edit} />
                <IconButton icon={s.hidden ? 'eye' : 'eye-off'} label={s.hidden ? 'Hiện lại' : 'Ẩn'} onclick={() => app.updateSentence(s, { hidden: !s.hidden })} />
            </footer>
        </div>
    {/if}
</article>
