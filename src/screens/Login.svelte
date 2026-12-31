<script>
    import { app } from '../app.svelte.js'
    import Panel from '../components/Panel.svelte'

    let email = $state('')
    let password = $state('')
    const signIn = (e) => {
        e.preventDefault()
        app.signIn(email, password)
    }
</script>

<main class="login">
    <h1 class="brand"><img src="assets/icon-192.png" alt="" />EnglishGym</h1>
    <Panel title="Đăng nhập">
        <form onsubmit={signIn}>
            <label>Email<input type="email" name="email" placeholder="ten@gmail.com" autocomplete="username" required bind:value={email} /></label>
            <label>Mật khẩu<input type="password" name="password" placeholder="Nhập mật khẩu" autocomplete="current-password" required bind:value={password} /></label>
            {#if app.loginError}<p class="login-error" role="alert">{app.loginError}</p>{/if}
            <button type="submit" class="btn large wide" disabled={app.syncing}>{app.syncing ? 'Đang đăng nhập' : 'Đăng nhập'}</button>
        </form>
    </Panel>
</main>
