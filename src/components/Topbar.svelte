<script>
    import { app } from '../app.svelte.js'
    import IconButton from './IconButton.svelte'

    const SIZES = [14, 16, 18]
    const foldLabel = $derived(app.look.folded ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên')
    const themeLabel = $derived(app.isDark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối')
</script>

<header class="topbar">
    <strong class="brand"><img src="assets/icon-192.png" alt="" /><span>EnglishGym</span></strong>
    <IconButton icon="panel-left" label={foldLabel} title={foldLabel} class="icon-btn fold" onclick={() => app.setLook({ folded: !app.look.folded })} />
    <IconButton icon={app.isDark ? 'sun' : 'moon'} label={themeLabel} title={themeLabel} onclick={() => app.setLook({ dark: !app.isDark })} />
    <IconButton icon="user" label="Hồ sơ" title="Hồ sơ" class="icon-btn to-profile" onclick={() => (app.overlay = 'profile')} />
    <IconButton icon="text-size" label="Cỡ chữ {app.textSize}, bấm để đổi" title="Cỡ chữ {app.textSize}px" onclick={() => app.setLook({ size: SIZES[(SIZES.indexOf(app.textSize) + 1) % 3] })} />
</header>
