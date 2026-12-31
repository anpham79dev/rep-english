<script>
    import { app } from '../app.svelte.js'
    import { shortDate } from '../lib/format.js'
    import { CHECKS, weekStart } from '../lib/practice.js'
    import Button from '../components/Button.svelte'
    import Icon from '../components/Icon.svelte'
    import PageHead from '../components/PageHead.svelte'
    import Panel from '../components/Panel.svelte'
    import Player from '../components/Player.svelte'
    import Game from './Game.svelte'

    const TABS = [['types', 'Bài tập'], ['checks', 'Kiểm tra'], ['week', 'Tuần này'], ['interview', 'Phỏng vấn'], ['sounds', 'Phát âm']]
    const groups = $derived(Object.entries(Object.groupBy(app.content.types, (t) => t.group)))
    const week = $derived(app.planWeek)
    const situation = $derived(app.content.situations.find((s) => week.situation.startsWith(s.name)))
    const played = $derived(new Set(app.plays.map((p) => p.type)))
</script>

<PageHead title="Luyện thêm">
    {#snippet tabs()}
        <div class="tabs">
            {#each TABS as [key, name] (key)}<button aria-current={app.practiceTab === key ? 'true' : null} onclick={() => ((app.practiceTab = key), (app.drill = app.game = null))}>{name}</button>{/each}
        </div>
    {/snippet}
</PageHead>

{#if app.drill}<Player />
{:else if app.game}<Game />
{:else if app.practiceTab === 'types'}
    <div class="row">
        <Button icon="play" onclick={() => app.playMix()}>Trộn 5 bài</Button>
        {#if app.dueToday.length}<Button kind="soft" icon="layers" onclick={() => app.playCards()}>Thẻ thông minh, {app.dueToday.length} câu</Button>{/if}
    </div>
    <p class="muted small">Đã chơi {played.size} trên {app.content.types.length} dạng. Dạng có chữ Gemini thì chơi với AI.</p>
    {#each groups as [group, types] (group)}
        <Panel>
            <details>
                <summary><span>{group}<small class="muted">{types.length} dạng</small></span><Icon name="chevron-down" /></summary>
                {#each types as type (type.n)}
                    <button class="lesson-row" onclick={() => app.playType(type)}><span>{type.name}</span><small>{[!app.hasItems(type) && 'Gemini', played.has(type.n) && 'đã chơi'].filter(Boolean).join(', ')}</small></button>
                {/each}
            </details>
        </Panel>
    {/each}
{:else if app.practiceTab === 'checks'}
    <Panel title="Làm lúc nào cũng được">
        {#each CHECKS as check (check.key)}<button class="lesson-row" onclick={() => app.playCheck(check)}><span>{check.name}</span><small>{check.note}</small></button>{/each}
    </Panel>
    <Panel title="Đề đầy đủ">
        <button class="lesson-row" onclick={() => app.goTo('exams')}><span>Part 5, 6, 7, thi nói và thi viết</span><small>Mở Luyện đề</small></button>
    </Panel>
{:else if app.practiceTab === 'week'}
    <div class="row">
        <Button kind="soft" icon="arrow-left" disabled={week.week === 1} onclick={() => (app.weekShown = week.week - 1)}>Tuần trước</Button>
        <Button kind="soft" icon="arrow-right" disabled={week.week === 52} onclick={() => (app.weekShown = week.week + 1)}>Tuần sau</Button>
    </div>
    <Panel title="Tuần {week.week}, từ {shortDate(weekStart(week.week))}">
        <dl class="rules">
            <dt>Ngữ pháp</dt><dd>{week.grammar}</dd>
            <dt>Đề nói</dt><dd>{week.topic}</dd>
            {#if week.situation}<dt>Tình huống</dt><dd>{week.situation}</dd>{/if}
            {#if week.words}<dt>Chủ đề từ</dt><dd>{week.words}</dd>{/if}
            {#if week.sound}<dt>Âm</dt><dd>{week.sound}</dd>{/if}
            {#if week.milestone}<dt>Mốc</dt><dd>{week.milestone}</dd>{/if}
        </dl>
    </Panel>
    {#if week.episode}
        <Panel title="Quillport: {week.episode.title}">
            <p>{week.episode.story}</p>
            <p class="muted">{week.episode.goal}</p>
            <div class="row"><Button icon="message-circle" onclick={() => app.playEpisode()}>Chơi tập này</Button></div>
        </Panel>
    {/if}
    {#if situation}
        <Panel title="Khung câu">
            {#each situation.frames as frame}<button class="lesson-row" lang="en" onclick={() => app.say(frame.replaceAll('(...)', 'something'))}><span>{frame}</span></button>{/each}
        </Panel>
    {/if}
{:else if app.practiceTab === 'interview'}
    {#each app.content.interview as group (group.group)}
        <Panel title={group.group}>
            {#each group.questions as question}<button class="lesson-row" lang="en" onclick={() => app.say(question)}><span>{question}</span></button>{/each}
            <div class="row"><Button icon="message-circle" onclick={() => app.playInterview(group)}>Phỏng vấn thử với Gemini</Button></div>
        </Panel>
    {/each}
{:else}
    <Panel title="Âm và nối âm">
        <p class="muted">Bấm để nghe từ mẫu.</p>
        {#each app.content.sounds as { sound, examples }}<button class="lesson-row" onclick={() => app.say(examples)}><span>{sound}</span><small lang="en">{examples}</small></button>{/each}
    </Panel>
{/if}
