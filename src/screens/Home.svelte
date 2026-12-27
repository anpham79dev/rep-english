<script>
    import { app } from '../app.svelte.js'
    import { STATUS_LABELS, WEEK_LABELS } from '../lib/labels.js'
    import { clock, longDate } from '../lib/format.js'
    import Button from '../components/Button.svelte'
    import Icon from '../components/Icon.svelte'
    import LinkRow from '../components/LinkRow.svelte'
    import Panel from '../components/Panel.svelte'
    import Pips from '../components/Pips.svelte'
    import Skills from './Skills.svelte'
    import SessionPanel from './SessionPanel.svelte'
    import FreePanel from './FreePanel.svelte'
    import GatePanel from './GatePanel.svelte'

    const plan = $derived(app.plan)
    const extras = $derived((plan.extras ?? []).filter((x) => x.name !== 'Gemini Live'))
    const hasLive = $derived(plan.session?.day === 3)
    const retryTopics = $derived(['buffer', 'weekend', 'finished'].includes(plan.kind) ? app.allTopics.filter((t) => t.status === 'retry') : [])
</script>

<header class="page-head">
    <h1>{longDate(app.today)}</h1>
    <div class="head-actions">
        <Button kind="soft" icon="calendar-days" onclick={() => app.openCalendar()}>Lịch</Button>
        <Button kind="soft" icon="circle-help" onclick={() => (app.overlay = 'guide')}>Cách dùng</Button>
    </div>
</header>

<Skills />

<div class="dash">
    <div class="col">
        {#if app.draft}
            <div class="notice">
                <p>Còn bản ghi dở của đề {app.draft.topicId}, dài {clock(Math.round(app.draft.seconds))}.</p>
                <div class="row"><Button onclick={() => app.resolveDraft(true)}>Giữ lại</Button><Button kind="plain" onclick={() => app.resolveDraft(false)}>Bỏ</Button></div>
            </div>
        {/if}
        {#if app.awaitingFeedback}
            {const take = $derived(app.awaitingFeedback)}
            <div class="notice">
                <p>Bài nói đề {take.topicId}, ngày {take.kind} chưa được Gemini sửa.</p>
                <Button onclick={() => app.openSend(take)}>Nhờ Gemini sửa</Button>
            </div>
        {/if}
        {#if plan.kind === 'session'}<SessionPanel />{:else}<FreePanel />{/if}
        {#if plan.kind === 'gate'}<GatePanel />{/if}
        {#if retryTopics.length}
            <Panel title="Đề cần quay lại">
                {#each retryTopics as t (t.id)}<p class="line"><span>{t.id}. {t.name}</span><Button kind="soft" onclick={() => app.studyNow({ topicId: t.id, day: 3 })}>Học lại</Button></p>{/each}
            </Panel>
        {/if}
        {#if app.recheck}
            {const { topicId, done } = $derived(app.recheck)}
            <Panel title="Kiểm lại đề cũ, 2 phút">
                <p class="line"><span>{topicId}. {app.topicOf(topicId).name}</span>
                    {#if done}<b>{done.stuckCount} chỗ bí</b>{:else}<Button kind="soft" icon="mic" onclick={() => app.openSpeak(topicId, 'recheck')}>Nói</Button>{/if}</p>
            </Panel>
        {/if}
    </div>

    <div class="col">
        <Panel title="Tuần này" class="week">
            <ol>
                {#each app.week as d (d.date)}<li class={['day-' + d.status, { today: d.date === app.today }]} title={WEEK_LABELS[d.status]}><span>{d.weekday}</span><i>{#if d.status === 'full'}<Icon name="check" />{:else if d.status === 'partial'}{d.count}/4{:else if d.status === 'missed'}<Icon name="minus" />{/if}</i></li>{/each}
            </ol>
            <p>Đã học {app.streak.daysThisWeek} ngày, mục tiêu là 4.{app.streak.weeks ? ` Đạt ${app.streak.weeks} tuần liên tiếp.` : ''}</p>
        </Panel>
        <Panel title="Nói: đã đạt {app.passedCount} trên 15 đề">
            <div class="board">
                {#each app.allTopics as t (t.id)}
                    <button class={t.status} aria-label="Đề {t.id}, {t.name}, {STATUS_LABELS[t.status]}" title={t.name} onclick={() => app.openTopic(t.id)}><b>{t.id}</b><Pips days={app.daysOf(t.id)} /></button>
                {/each}
            </div>
            <p class="muted small">Ba vạch dưới mỗi số là ba ngày của đề. Ô xanh lá là đề đã đạt.</p>
        </Panel>
        {#if app.backupDue}
            <Panel title="Sao lưu">
                <p class="muted">Đã một tuần chưa lưu bản sao. Dữ liệu chỉ nằm trên máy này.</p>
                <div class="row"><Button kind="soft" onclick={() => app.goTo('sentences')}>Đi lưu</Button></div>
            </Panel>
        {/if}
        {#if extras.length || hasLive}
            <Panel title="Còn thời gian thì học thêm">
                {#each extras as { name, link } (name)}<LinkRow icon={name.startsWith('Nghe') ? 'headphones' : 'book-open'} href={link}>{name}</LinkRow>{/each}
                {#if hasLive}<LinkRow icon="message-circle" onclick={() => app.copyLivePrompt(plan.session.topicId)}>Chép lời nhắn để hỏi đáp 5 phút với Gemini Live</LinkRow>{/if}
            </Panel>
        {/if}
    </div>
</div>
