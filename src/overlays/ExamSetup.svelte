<script>
    import { app } from '../app.svelte.js'
    import { clock } from '../lib/format.js'
    import Button from '../components/Button.svelte'
    import Icon from '../components/Icon.svelte'
    import LinkRow from '../components/LinkRow.svelte'
    import StepPage from '../components/StepPage.svelte'

    const LIMITS = [15, 30, 45, 60, 75, 90, 120]
    const setup = $derived(app.examSetup)
    const test = $derived(app.tests.find((t) => t.id === setup.testId))
    const blocks = $derived(app.blocksOf(test))
    const picked = $derived(blocks.filter((b) => setup.real || setup.picked.includes(b.key)))
    const minutes = $derived(picked.reduce((s, b) => s + b.minutes, 0))
    const source = $derived(app.dictationSources.flatMap((g) => g.items).find((x) => x.id === test.id))
    const result = (b) => {
        const time = clock(test.done[b.key].seconds)
        return b.hasKey ? `Đúng ${b.right}/${b.numbers.length}, ${time}` : `Đã làm, ${time}, chờ đáp án`
    }
</script>

<StepPage title={test.name} action={setup.real ? `Thi thử, ${minutes} phút` : `Làm ${picked.length} phần`} onaction={() => app.startExam()}>
    {#if test.id.startsWith('gym-mock-')}
        <p class="muted">200 câu · 120 phút. Đề mô phỏng của EnglishGym dùng lại bài tập ESL Lounge, bổ sung ảnh và bài đọc mới. Phần nghe dùng giọng trình duyệt.</p>
    {:else if test.format === 'toeic-lr'}
        <p class="muted">Mức {test.level.toLowerCase()} ước tính theo độ dài bài đọc ({test.readingWords} từ) và lời thoại ({test.listeningWords} từ). Trình duyệt đọc lời thoại. <a href={test.source} target="_blank" rel="noopener">Nguồn 990English</a></p>
    {/if}
    <div class="choices" role="group" aria-label="Cách làm">
        <button aria-pressed={!setup.real} onclick={() => (app.examSetup.real = false)}>Luyện tập</button>
        <button aria-pressed={setup.real} onclick={() => (app.examSetup.real = true)}>Thi thử cả đề</button>
    </div>
    <p class="muted">{setup.real ? 'Làm cả đề một mạch. File nghe phát một lần, hết giờ app tự nộp.' : 'Chọn phần muốn làm. Được nghe lại, lưu từ, nghỉ giữa chừng.'}</p>
    <div class="section">
        {#each blocks as b (b.key)}
            <div class="part">
                <label class="check"><input type="checkbox" name="parts" value={b.key} disabled={setup.real} checked={setup.real || setup.picked.includes(b.key)} onchange={(e) => (app.examSetup.picked = e.target.checked ? [...setup.picked, b.key] : setup.picked.filter((k) => k !== b.key))} />
                    <span>{b.name}<small>{b.graded ? result(b) : `${b.numbers.length} câu, ${b.minutes} phút`}</small></span></label>
                {#if b.graded}<Button kind="soft" onclick={() => app.openExam(test, b)}>Xem lại</Button>{/if}
            </div>
        {/each}
    </div>
    {#if !setup.real}
        <label>Giới hạn thời gian<select name="limit" bind:value={app.examSetup.minutes}><option value="">Không giới hạn</option>{#each LIMITS as m}<option value={m}>{m} phút</option>{/each}</select></label>
    {/if}
    <div class="section">
        {#if source}<LinkRow icon="headphones" onclick={() => app.openDictation(source)}>Chép chính tả đề này</LinkRow>{/if}
        <LinkRow icon="pencil" onclick={() => app.openTestForm(test)}>Sửa tên, file và đáp án</LinkRow>
        <LinkRow icon="trash-2" onclick={() => app.discardTest(test)}>Bỏ đề này</LinkRow>
    </div>
</StepPage>
