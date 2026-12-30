<script>
    import { app } from '../app.svelte.js'
    import Button from '../components/Button.svelte'
    import PageHead from '../components/PageHead.svelte'
    import HandsFreeButton from '../components/HandsFreeButton.svelte'
    import Icon from '../components/Icon.svelte'
    import Panel from '../components/Panel.svelte'
    import Sentence from './Sentence.svelte'

    const due = $derived(app.dueToday)
</script>

<PageHead title="Câu đã lưu" note={app.sentences.length ? 'Câu Gemini sửa cho bạn, câu ngữ pháp và từ mới. App tự nhắc ôn đúng ngày.' : ''} />

{#if app.sentences.length}
    <div class="row">
        {#if due.length}<Button icon="layers" onclick={() => app.openReview(due, true)}>Ôn {due.length} câu hôm nay</Button>{/if}
        <HandsFreeButton />
    </div>
    <label class="search"><Icon name="search" /><input type="search" name="search" placeholder="Tìm tiếng Việt hoặc tiếng Anh" bind:value={app.query} aria-label="Tìm câu" /></label>
    <Panel class="sentence-list">
        {#each app.foundSentences as sentence (sentence.id)}<Sentence {sentence} />{:else}<p>Không có câu nào khớp.</p>{/each}
    </Panel>
{:else}
    <Panel title="Chưa có câu nào">
        <p>Học xong buổi đầu thì các câu Gemini sửa cho bạn sẽ nằm ở đây.</p>
        <div class="row"><Button onclick={() => app.goTo('home')}>Về Hôm nay</Button></div>
    </Panel>
{/if}

<Panel title="Sao lưu">
    <p>Dữ liệu chỉ nằm trên máy này. Mỗi tuần nên lưu một file vào Drive, file không kèm ghi âm.</p>
    <div class="row">
        {#if app.backupFile}<Button icon="send" onclick={() => app.saveBackup()}>Chọn chỗ cất file</Button>{:else}<Button icon="download" onclick={() => app.prepareBackup()}>Lưu bản sao</Button>{/if}
        <label class="btn soft"><Icon name="upload" />Mở bản sao<input type="file" name="backup" accept=".txt,.json,text/plain" onchange={(e) => app.openBackup(e)} /></label>
    </div>
</Panel>
