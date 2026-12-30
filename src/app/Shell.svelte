<script lang="ts">
    // Khung app. Địa chỉ có dạng #/log/grammar:he-she-s. Một phòng hỏng thì chỉ phòng đó hỏng.
    import { ROOMS } from './rooms.ts'

    let { onbroken }: { onbroken: (e: unknown) => void } = $props()
    const read = () => location.hash.slice(2) || 'today'
    let path = $state(read())
    const parts = $derived(path.split('/'))
    const open = $derived(ROOMS[parts[0]!] ?? ROOMS.today!)
</script>

<svelte:window onhashchange={() => (path = read())} />

{#key path}
    <svelte:boundary onerror={onbroken}>
        {#await open() then { default: Room }}<Room args={parts.slice(1)} />{/await}
        {#snippet failed(_error, reset)}
            <p id="failed">Phòng này đang lỗi. Dữ liệu của bạn vẫn còn.</p>
            <button onclick={reset}>Thử lại</button>
        {/snippet}
    </svelte:boundary>
{/key}
