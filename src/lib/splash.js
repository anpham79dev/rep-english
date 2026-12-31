const MIN_MS = 1800

let hidden = false

// counts from page start, so a slow load adds no wait
export async function hideSplash() {
    if (hidden) return
    hidden = true
    await new Promise((resolve) => setTimeout(resolve, MIN_MS - performance.now()))
    const splash = document.getElementById('splash')
    await splash?.animate({ opacity: 0 }, 200).finished
    splash?.remove()
}
