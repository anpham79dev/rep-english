import { handle } from './_sync.js'
import { blobStorage } from './_blob.js'
import { account } from './_account.js'

export default {
    fetch: (request) => handle(request, blobStorage, account),
}
