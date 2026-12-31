import * as store from '../lib/store.js'
import * as cloud from '../lib/cloud.js'
import { local } from './shared.js'

// the personal build has no server to sign in to
const NEEDS_LOGIN = import.meta.env.MODE !== 'personal'

export const withSync = (Base) => class extends Base {
    account = $state.raw(local.get('account'))
    syncing = $state(false)
    signingIn = $state(false)
    loginError = $state('')

    get locked() {
        return NEEDS_LOGIN && (!this.account || this.signingIn)
    }

    setAccount(account) {
        this.account = account
        local.set('account', account)
    }
    autoSync() {
        if (this.account && !this.overlay && navigator.onLine) this.syncNow({ quiet: true })
    }
    async signIn(email, password) {
        if (this.signingIn) return
        this.signingIn = this.syncing = true
        this.loginError = ''
        try {
            const token = await cloud.login(email, password)
            this.setAccount({ email: email.trim(), token })
            this.syncing = false
            await this.syncNow()
            // a returning user needs no first-run guide
            if (this.overlay === 'guide' && this.studyDays.size) this.overlay = null
        } catch (e) {
            this.loginError = e.message
        } finally {
            this.signingIn = this.syncing = false
        }
    }
    async syncNow({ quiet = false } = {}) {
        if (this.syncing || !this.account) return
        this.syncing = true
        try {
            const { received, reset } = await cloud.sync(this.account.token, local.get('resetSeen') ?? 0)
            local.set('resetSeen', reset)
            Object.assign(this, await store.readAll())
            this.setAccount({ ...this.account, at: Date.now() })
            local.set('lastBackup', Date.now())
            if (!quiet) this.notify(received ? `Đã đồng bộ, nhận ${received} mục mới.` : 'Đã đồng bộ.')
        } catch (e) {
            if (e.status === 401) this.signOut()
            if (!quiet || e.status === 401) this.notify('Chưa đồng bộ được: ' + e.message)
        } finally {
            this.syncing = false
        }
    }
    async clearAll() {
        const where = this.account ? 'trên máy này và trên máy chủ. Máy khác cũng bị xoá khi đồng bộ' : 'trên máy này'
        if (this.syncing || !(await this.ask('Xoá toàn bộ dữ liệu?', `Bài đã học, ghi âm, đề và PDF bị xoá ${where}. Không lấy lại được.`, 'Xoá hết'))) return
        this.syncing = true
        try {
            const at = Date.now()
            // server first, so a failure loses nothing
            if (this.account) await cloud.clear(this.account.token, at)
            await store.clearAll()
            const keep = ['eg:account', 'eg:look', 'eg:guideSeen']
            for (const key of Object.keys(localStorage)) if (key.startsWith('eg:') && !keep.includes(key)) localStorage.removeItem(key)
            local.set('resetSeen', at)
            location.reload()
        } catch (e) {
            this.syncing = false
            this.notify('Chưa xoá được: ' + e.message)
        }
    }
    signOut() {
        if (this.overlay) this.close()
        this.setAccount(null)
    }
}
