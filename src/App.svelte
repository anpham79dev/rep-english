<script>
    import { app } from './app.svelte.js'
    import { SCREENS, VERSION } from './lib/labels.js'
    import Button from './components/Button.svelte'
    import Icon from './components/Icon.svelte'
    import Panel from './components/Panel.svelte'
    import Dialog from './components/Dialog.svelte'
    import Overlay from './overlays/Overlay.svelte'
    import Home from './screens/Home.svelte'
    import Exams from './screens/Exams.svelte'
    import Topics from './screens/Topics.svelte'
    import Grammar from './screens/Grammar.svelte'
    import Sentences from './screens/Sentences.svelte'
    import Stats from './screens/Stats.svelte'

    const VIEWS = { home: Home, exams: Exams, topics: Topics, grammar: Grammar, sentences: Sentences, stats: Stats }
    const View = $derived(VIEWS[app.screen])

    app.init()
    $effect(() => {
        document.documentElement.classList.toggle('no-scroll', !!app.overlay)
    })
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && app.dismiss()} />

<nav aria-label="Các màn hình">
    <strong class="brand">EnglishGym <small>{VERSION}</small></strong>
    {#each SCREENS as [key, name, icon]}
        <button class="to-{key}" aria-current={app.screen === key ? 'page' : null} onclick={() => app.goTo(key)}><Icon name={icon} /><span>{name}</span></button>
    {/each}
</nav>

{#if app.ready}
    <main class={app.screen}><View /></main>
    {#if app.overlay}<Overlay />{/if}
{:else if app.loadError}
    <main><Panel title="Không đọc được dữ liệu trên máy">
        <p>{app.loadError}</p>
        <div class="row"><Button onclick={() => location.reload()}>Tải lại trang</Button></div>
    </Panel></main>
{/if}
{#if app.dialog}<Dialog />{/if}
{#if app.toast}<p class="toast" role="status">{app.toast}</p>{/if}
{#if app.confetti}
    <div class="confetti" aria-hidden="true">{#each { length: 30 }, i}<i style="left:{(i * 37) % 100}%;animation-delay:{(i % 7) / 10}s"></i>{/each}</div>
{/if}
