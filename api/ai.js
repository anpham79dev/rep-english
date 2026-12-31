import { handle } from './_ai.js'
import { account } from './_account.js'

export default {
    fetch: (request) => handle(request, account, process.env),
}
