import { computed, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { parseLabels, useAccountsStore } from '@/stores/accounts'
import type { AccountRecord, AccountType } from '@/types/accounts'

type FieldKey = 'label' | 'type' | 'login' | 'password'

type TouchedMap = Record<string, Record<FieldKey, boolean>>

export const useAccountsForm = () => {
  const store = useAccountsStore()
  const { accounts } = storeToRefs(store)
  const { t } = useI18n()

  const typeOptions = computed(() => [
    { title: t('types.ldap'), value: 'LDAP' satisfies AccountType },
    { title: t('types.local'), value: 'LOCAL' satisfies AccountType },
  ])

  const touched = reactive<TouchedMap>({})

  const ensureTouched = (id: string) => {
    if (!touched[id]) {
      touched[id] = {
        label: false,
        type: false,
        login: false,
        password: false,
      }
    }
  }

  const markTouched = (id: string, field: FieldKey) => {
    ensureTouched(id)
    touched[id][field] = true
  }

  const handleAdd = () => {
    store.addAccount()
  }

  const handleRemove = (id: string) => {
    store.removeAccount(id)
    delete touched[id]
  }

  const handleLabelBlur = (account: AccountRecord) => {
    markTouched(account.id, 'label')
    if (account.labelInput.length <= 50) {
      account.labels = parseLabels(account.labelInput)
    }
  }

  const handleTypeChange = (account: AccountRecord) => {
    markTouched(account.id, 'type')
    if (account.type === 'LDAP') {
      account.password = null
    }
    if (account.type === 'LOCAL' && account.password === null) {
      account.password = ''
    }
  }

  const isLocal = (account: AccountRecord) => account.type === 'LOCAL'

  const labelErrors = (account: AccountRecord) => {
    if (!touched[account.id]?.label) {
      return []
    }
    if (account.labelInput.length > 50) {
      return [t('validation.max50')]
    }
    return []
  }

  const typeErrors = (account: AccountRecord) => {
    if (!touched[account.id]?.type) {
      return []
    }
    if (!account.type) {
      return [t('validation.selectType')]
    }
    return []
  }

  const loginErrors = (account: AccountRecord) => {
    if (!touched[account.id]?.login) {
      return []
    }
    if (!account.login.trim()) {
      return [t('validation.required')]
    }
    if (account.login.length > 100) {
      return [t('validation.max100')]
    }
    return []
  }

  const passwordErrors = (account: AccountRecord) => {
    if (!isLocal(account)) {
      return []
    }
    if (!touched[account.id]?.password) {
      return []
    }
    if (!account.password || !account.password.trim()) {
      return [t('validation.required')]
    }
    if (account.password.length > 100) {
      return [t('validation.max100')]
    }
    return []
  }

  return {
    t,
    accounts,
    typeOptions,
    isLocal,
    handleAdd,
    handleRemove,
    handleLabelBlur,
    handleTypeChange,
    markTouched,
    labelErrors,
    typeErrors,
    loginErrors,
    passwordErrors,
  }
}