<script
    lang="ts"
    generics="T extends { id: string }"
>
    // Danh sách dài: cuộn gần tới đáy thì lấy trang sau. Dòng ngoài màn hình thì trình duyệt không vẽ.
    import type { Snippet } from 'svelte'
    import type { Page } from '../contracts/page.ts'

    interface Props {
        load: (after: IDBValidKey | null) => Promise<Page<T>>
        row: Snippet<[T]>
        max?: number // tới đây thì dừng, vì càng nhiều dòng càng khựng
    }
    let { load, row, max = 1000 }: Props = $props()
    let rows = $state.raw<T[]>([])
    let more = $state(true)
    let after: IDBValidKey | null = null
    let busy = false

    async function next() {
        if (busy) return
        busy = true
        const p = await load(after)
        after = p.after
        more = !!p.after
        rows = [...rows, ...p.rows]
        busy = false
    }
    const nearEnd = (el: Element) => {
        const io = new IntersectionObserver(([x]) => x!.isIntersecting && next(), {
            rootMargin: '600px',
        })
        io.observe(el)
        return () => io.disconnect()
    }
</script>

{#each rows as r (r.id)}<div class="row">{@render row(r)}</div>{/each}
{#if more && rows.length >= max}<button onclick={() => (rows = [])}>Xem tiếp từ dòng này</button>
{:else if more}{#key rows.length}<div
            class="end"
            {@attach nearEnd}
        ></div>{/key}{/if}

<style>
    .row {
        content-visibility: auto;
        contain-intrinsic-size: auto 64px;
    }
    .end {
        height: 1px;
    }
</style>
