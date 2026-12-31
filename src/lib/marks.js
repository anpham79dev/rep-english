// CSS Highlight, so Svelte's DOM is untouched
function rangeOf(root, start, end) {
    const range = document.createRange()
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    let at = 0
    for (let node; (node = walker.nextNode()); at += node.length) {
        if (start >= at && start <= at + node.length) range.setStart(node, start - at)
        if (end <= at + node.length) {
            range.setEnd(node, end - at)
            break
        }
    }
    return range
}
export function paintMarks(marks) {
    if (!globalThis.Highlight) return
    const ranges = marks.flatMap((m) => {
        const root = document.querySelector(`[data-mark="${m.where}"]`)
        return root ? [rangeOf(root, m.start, m.end)] : []
    })
    CSS.highlights.set('mark', new Highlight(...ranges))
}
export function readSelection() {
    const selection = getSelection()
    if (!selection.rangeCount || selection.isCollapsed) return null
    const range = selection.getRangeAt(0).cloneRange()
    const node = range.startContainer
    const root = (node.nodeType === 1 ? node : node.parentElement).closest('[data-mark]')
    if (!root) return null
    if (!root.contains(range.endContainer)) range.setEnd(root, root.childNodes.length)
    const before = document.createRange()
    before.selectNodeContents(root)
    before.setEnd(range.startContainer, range.startOffset)
    const start = before.toString().length
    const text = range.toString()
    return text.trim() ? { where: root.dataset.mark, start, end: start + text.length, text: text.trim() } : null
}
