<script>
    import { app } from '../app.svelte.js'
    import IconButton from '../components/IconButton.svelte'
    import Calendar from './Calendar.svelte'
    import Dictation from './Dictation.svelte'
    import Exam from './Exam.svelte'
    import ExamSetup from './ExamSetup.svelte'
    import Finished from './Finished.svelte'
    import Guide from './Guide.svelte'
    import HandsFree from './HandsFree.svelte'
    import Review from './Review.svelte'
    import Send from './Send.svelte'
    import Speak from './Speak.svelte'
    import Speaking from './Speaking.svelte'
    import Step from './Step.svelte'
    import TaskResult from './TaskResult.svelte'
    import TestForm from './TestForm.svelte'
    import Topic from './Topic.svelte'
    import Writing from './Writing.svelte'

    const VIEWS = { calendar: Calendar, dictation: Dictation, exam: Exam, examSetup: ExamSetup, finished: Finished, guide: Guide, handsFree: HandsFree, review: Review, send: Send, speak: Speak, speaking: Speaking, step: Step, taskResult: TaskResult, testForm: TestForm, topic: Topic, writing: Writing }
    const View = $derived(VIEWS[app.overlay])
</script>

<div class="overlay {app.overlay}" role="dialog" aria-modal="true" tabindex="-1" {@attach (node) => node.focus()}>
    {#if !app.isRecording}<IconButton icon="x" label="Đóng" class="icon-btn close" onclick={() => app.dismiss()} />{/if}
    {#if app.inSession && app.overlay !== 'finished'}
        <div class="progress">
            <div class="segments" aria-hidden="true">{#each app.steps as { key } (key)}<i class={{ done: app.isStepDone(key), now: key === app.stepKey }}></i>{/each}</div>
            <p>Bước {app.stepNumber} trên {app.steps.length}{#if app.canSkip}<button onclick={() => app.skipStep()}>Bỏ qua</button>{/if}</p>
        </div>
    {/if}
    <View />
</div>
