<script>
    import { app } from './app.svelte.js'
    import { VERSION } from './lib/labels.js'
    import { hideSplash } from './lib/splash.js'
    import Button from './components/Button.svelte'
    import Menu from './components/Menu.svelte'
    import Panel from './components/Panel.svelte'
    import Topbar from './components/Topbar.svelte'
    import Dialog from './components/Dialog.svelte'
    import Overlay from './overlays/Overlay.svelte'
    import Home from './screens/Home.svelte'
    import Exams from './screens/Exams.svelte'
    import Topics from './screens/Topics.svelte'
    import Grammar from './screens/Grammar.svelte'
    import Sentences from './screens/Sentences.svelte'
    import Stats from './screens/Stats.svelte'
    import Login from './screens/Login.svelte'
    import Practice from './screens/Practice.svelte'

    const VIEWS = { home: Home, exams: Exams, topics: Topics, grammar: Grammar, sentences: Sentences, stats: Stats, practice: Practice }
    const View = $derived(VIEWS[app.screen])

    app.init()
    $effect(() => {
        if (app.locked || app.ready || app.loadError) hideSplash()
    })
    $effect(() => {
        document.documentElement.classList.toggle('no-scroll', !!app.overlay)
    })
    $effect(() => {
        const { dataset, style } = document.documentElement
        dataset.theme = app.isDark ? 'dark' : 'light'
        style.fontSize = app.textSize + 'px'
        for (const meta of document.querySelectorAll('meta[name="theme-color"]')) meta.content = app.isDark ? '#111827' : '#ffffff'
    })
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && !app.locked && app.dismiss()} />

{#if app.locked}
    <Login />
{:else}
    <Menu />
    <div class={['page', { folded: app.look.folded }]}>
        <Topbar />
        {#if app.ready}
            <main class={app.screen}><View /></main>
        {:else if app.loadError}
            <main><Panel title="Không đọc được dữ liệu trên máy">
                <p>{app.loadError}</p>
                <div class="row"><Button onclick={() => location.reload()}>Tải lại trang</Button></div>
            </Panel></main>
        {/if}
        <footer class="foot">© {new Date().getFullYear()} Rep English<span class="badge">{VERSION}</span></footer>
    </div>
    {#if app.ready && app.overlay}<Overlay />{/if}
{/if}
{#if app.waitingUpdate && !app.overlay}
    <div class="update" role="status"><p>Có bản mới.</p><Button kind="soft" onclick={() => app.useUpdate()}>Dùng ngay</Button></div>
{/if}
{#if app.dialog}<Dialog />{/if}
{#if app.toast}<p class="toast" role="status">{app.toast}</p>{/if}
{#if app.confetti}
    <div class="confetti" aria-hidden="true">{#each { length: 30 }, i}<i style="left:{(i * 37) % 100}%;animation-delay:{(i % 7) / 10}s"></i>{/each}</div>
{/if}
