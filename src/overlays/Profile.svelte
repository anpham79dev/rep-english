<script>
    import { app } from '../app.svelte.js'
    import { VERSION } from '../lib/labels.js'
    import Button from '../components/Button.svelte'
    import Icon from '../components/Icon.svelte'
    import Panel from '../components/Panel.svelte'
    import { shortDate } from '../lib/format.js'
</script>

<div class="narrow">
    <h2>Hồ sơ</h2>
    <p class="muted">Đã học {app.studyDays.size} ngày, đạt {app.passedCount} trên 15 đề, lưu {app.sentences.length} câu.</p>
    {#if app.account}
        <Panel title="Tài khoản">
            <p>{app.account.email}</p>
            {#if app.account.at}<p class="muted small">Đồng bộ lần cuối ngày {shortDate(new Date(app.account.at).toLocaleDateString('sv'))}.</p>{/if}
            <div class="row">
                <Button icon="upload" disabled={app.syncing} onclick={() => app.syncNow()}>{app.syncing ? 'Đang đồng bộ' : 'Đồng bộ ngay'}</Button>
                <Button kind="plain" disabled={app.syncing} onclick={() => app.signOut()}>Đăng xuất</Button>
            </div>
        </Panel>
    {/if}
    <Panel title="Sao lưu">
        <p>File bản sao giữ bài đã học, không kèm ghi âm và PDF.</p>
        <div class="row">
            {#if app.backupFile}<Button icon="send" onclick={() => app.saveBackup()}>Chọn chỗ cất file</Button>{:else}<Button icon="download" onclick={() => app.prepareBackup()}>Lưu bản sao</Button>{/if}
            <label class="btn soft"><Icon name="upload" />Mở bản sao<input type="file" name="backup" accept=".txt,.json,text/plain" onchange={(e) => app.openBackup(e)} /></label>
        </div>
    </Panel>
    <Panel title="Xoá dữ liệu">
        <p>Xoá hết bài đã học, ghi âm, đề và PDF để bắt đầu lại.{app.account ? ' Xoá cả trên máy chủ và các máy đã đăng nhập.' : ''}</p>
        <div class="row"><Button kind="danger" disabled={app.syncing} onclick={() => app.clearAll()}>Xoá toàn bộ dữ liệu</Button></div>
    </Panel>
    <p class="muted small">Phiên bản {VERSION}</p>
</div>
