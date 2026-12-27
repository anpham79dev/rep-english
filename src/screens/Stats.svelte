<script>
    import { app } from '../app.svelte.js'
    import { taskScore } from '../lib/core.js'
    import { shortDate } from '../lib/format.js'
    import { TASK_KINDS } from '../lib/labels.js'
    import Button from '../components/Button.svelte'
    import Icon from '../components/Icon.svelte'
    import Panel from '../components/Panel.svelte'
    import Quiz from './Quiz.svelte'

    const stats = $derived(app.quizStats)
    const highest = $derived(Math.max(1, ...stats.days.map((d) => d.right + d.wrong)))
    const stuck = $derived(app.allTopics.filter((t) => t.first != null))
    const mostStuck = $derived(Math.max(1, ...stuck.flatMap((t) => [t.first, t.last])))
    const scored = $derived(app.doneTasks.map((t) => ({ t, score: t.kind === 'dictation' ? { got: t.right, max: t.total } : taskScore(t) })).filter((x) => x.score).slice(0, 8))
    const answerOf = (q) => q.text.replace('[...]', q.options[q.answer])
</script>

<header class="page-head"><h1>Thống kê</h1></header>

{#if app.quiz}
    <Panel class="narrow">
        <Button kind="plain back" icon="arrow-left" onclick={() => (app.quiz = null)}>Về thống kê</Button>
        <Quiz />
    </Panel>
{:else}
    {#if stats.attempts}
        <div class="tiles">
            <Panel><p>Lượt trả lời</p><b>{stats.attempts}</b></Panel>
            <Panel><p>Tỉ lệ đúng</p><b>{stats.accuracy}%</b></Panel>
            <Panel><p>Ngữ pháp đang sai</p><b>{stats.wrongNow.length}</b></Panel>
        </div>
        <div class="groups">
            <Panel title="Đúng và sai trong 14 ngày">
                <p class="legend"><span><i class="right"></i>Đúng</span><span><i class="wrong"></i>Sai</span></p>
                <div class="columns">
                    <small class="top">{highest}</small>
                    {#each stats.days as { date, right, wrong }, i (date)}
                        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
                        <div tabindex="0" role="img" aria-label="{shortDate(date)}: đúng {right}, sai {wrong}">
                            <span class="bars">{#if wrong}<i class="wrong" style="height:{(wrong / highest) * 100}%"></i>{/if}{#if right}<i class="right" style="height:{(right / highest) * 100}%"></i>{/if}</span>
                            <span class={['tip', { left: i > 9, start: i < 4 }]}><b>{right}</b> đúng, <b>{wrong}</b> sai<small>{shortDate(date)}</small></span>
                            <small>{(stats.days.length - 1 - i) % 3 ? '' : shortDate(date)}</small>
                        </div>
                    {/each}
                </div>
                <details>
                    <summary>Xem bảng số<Icon name="chevron-down" /></summary>
                    <table>
                        <thead><tr><th>Ngày</th><th>Đúng</th><th>Sai</th></tr></thead>
                        <tbody>{#each stats.days as { date, right, wrong } (date)}<tr><td>{shortDate(date)}</td><td>{right}</td><td>{wrong}</td></tr>{/each}</tbody>
                    </table>
                </details>
            </Panel>
            {#if stats.parts.length}
                <Panel title="Đề nghe đọc: Part hay sai">
                    {#each stats.parts as { id, rate, wrong, total } (id)}
                        <button class="bar-row" onclick={() => app.goTo('exams')}>
                            <span>Part {id}, {id < 5 ? 'nghe' : 'đọc'}<small>Sai {wrong} trên {total} câu</small></span>
                            <span class="track"><i style="width:{rate}%"></i></span><b>{rate}%</b>
                        </button>
                    {/each}
                </Panel>
            {/if}
            <Panel title="Bài ngữ pháp hay sai">
                {#each stats.lessons.slice(0, 8) as { id, rate, wrong, total } (id)}
                    <button class="bar-row" onclick={() => app.goToLesson(id)}>
                        <span>{app.cardOf(id).name}<small>Sai {wrong} trên {total} lượt</small></span>
                        <span class="track"><i style="width:{rate}%"></i></span><b>{rate}%</b>
                    </button>
                {:else}<p>Chưa sai câu nào.</p>{/each}
            </Panel>
        </div>
        {#if stats.wrongNow.length}
            <Panel title="Câu ngữ pháp đang sai">
                <p class="muted">Làm đúng lại thì câu tự ra khỏi danh sách.</p>
                <div class="row"><Button onclick={() => app.startQuiz()}>Làm lại câu sai</Button></div>
                <ul class="wrong-list">{#each stats.wrongNow.slice(0, 10) as q (q.id)}<li><b lang="en">{answerOf(q)}</b><small>{q.explanation}</small></li>{/each}</ul>
                {#if stats.wrongNow.length > 10}<p class="muted small">Còn {stats.wrongNow.length - 10} câu nữa.</p>{/if}
            </Panel>
        {/if}
    {:else}
        <Panel title="Chưa làm câu nào">
            <p>Làm một phần trong Luyện đề hoặc trắc nghiệm ngữ pháp, biểu đồ đúng sai sẽ hiện ở đây.</p>
            <div class="row"><Button onclick={() => app.goTo('exams')}>Mở Luyện đề</Button></div>
        </Panel>
    {/if}
    {#if scored.length}
        <Panel title="Nói, viết và chép chính tả gần đây">
            {#each scored as { t, score } (t.id)}
                <button class="bar-row" onclick={() => (t.kind === 'dictation' ? app.openExamTab('dictation') : app.openTaskResult(t))}>
                    <span>{t.kind === 'dictation' ? t.title : app.taskName(t)}<small>{TASK_KINDS[t.kind]}, ngày {shortDate(t.date)}: {score.got}/{score.max} {t.kind === 'dictation' ? 'từ' : 'điểm'}</small></span>
                    <span class="track good"><i style="width:{(score.got / score.max) * 100}%"></i></span><b>{Math.round((score.got / score.max) * 100)}%</b>
                </button>
            {/each}
        </Panel>
    {/if}
    {#if stuck.length}
        <Panel title="Chỗ bí từng đề">
            <p class="legend"><span><i class="first"></i>Lần đầu</span><span><i class="last"></i>Gần nhất</span></p>
            {#each stuck as t (t.id)}
                <button class="bar-row" onclick={() => app.openTopic(t.id)}>
                    <span>{t.id}. {t.name}<small>Lần đầu {t.first}, gần nhất {t.last}</small></span>
                    <span class="track dots"><i class="first" style="left:{(t.first / mostStuck) * 100}%"></i><i class="last" style="left:{(t.last / mostStuck) * 100}%"></i></span><b>{t.last}</b>
                </button>
            {/each}
        </Panel>
    {/if}
{/if}
