import { del, get, list, put } from '@vercel/blob'

export const blobStorage = {
    put: (path, body) => put(path, body, { access: 'private', addRandomSuffix: false, allowOverwrite: true }),
    get: async (path) => (await get(path, { access: 'private', useCache: false }))?.stream ?? null,
    async list(prefix) {
        const paths = []
        let cursor
        do {
            const page = await list({ prefix, cursor })
            paths.push(...page.blobs.map((b) => b.pathname))
            cursor = page.hasMore ? page.cursor : undefined
        } while (cursor)
        return paths
    },
    del: (paths) => del(paths),
}
