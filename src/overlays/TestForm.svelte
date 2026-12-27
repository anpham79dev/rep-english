<script>
    import { app } from '../app.svelte.js'
    import StepPage from '../components/StepPage.svelte'

    const form = $derived(app.testForm)
    let audio = $state()
    let pdf = $state()
</script>

<StepPage title={form.id ? 'Sửa đề' : 'Thêm đề'} hint="File nào chưa có thì để trống, thêm sau cũng được." action="Lưu đề" onaction={() => app.saveTestForm(audio.files, pdf.files[0])}>
    <label>Tên đề<input type="text" name="test-name" bind:value={app.testForm.name} placeholder="ETS 2024, Test 1" /></label>
    <label>File nghe, chọn nhiều file được<input class="shown" type="file" name="test-audio" accept="audio/*" multiple bind:this={audio} /></label>
    <label>File PDF của đề<input class="shown" type="file" name="test-pdf" accept="application/pdf" bind:this={pdf} /></label>
    <label>Đáp án<textarea rows="6" name="test-key" bind:value={app.testForm.key} placeholder="101. A  102. B  103. C"></textarea></label>
    <label>Dãy chữ không có số thì bắt đầu từ câu
        <select name="first-number" bind:value={app.testForm.first}><option value={1}>1, đề đủ 200 câu hoặc phần nghe</option><option value={101}>101, phần đọc</option></select>
    </label>
    {#if form.error}<p class="error" role="alert">{form.error}</p>{/if}
</StepPage>
