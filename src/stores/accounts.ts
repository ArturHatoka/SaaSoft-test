import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { AccountLabel, AccountRecord } from '@/types/accounts'

const STORAGE_KEY = 'saasoft.accounts'

const makeId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `acc_${Date.now()}_${Math.random().toString(16).slice(2)}`
}

export const parseLabels = (raw: string): AccountLabel[] => {
  return raw
    .split(';')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((text) => ({ text }))
}

const createEmptyAccount = (): AccountRecord => ({
  id: makeId(),
  labelInput: '',
  labels: [],
  type: '',
  login: '',
  password: null,
})

const normalizeAccount = (value: Partial<AccountRecord>): AccountRecord => {
  const labelInput =
    value.labelInput ?? value.labels?.map((label: AccountLabel) => label.text).join('; ') ?? ''
  const type = value.type ?? ''
  const password = value.password ?? null
  return {
    id: value.id ?? makeId(),
    labelInput,
    labels: Array.isArray(value.labels) ? value.labels : parseLabels(labelInput),
    type,
    login: value.login ?? '',
    password: type === 'LOCAL' && password === null ? '' : password,
  }
}

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<AccountRecord[]>([])

  const load = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) {
        return
      }
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        accounts.value = parsed.map((item: Partial<AccountRecord>) => normalizeAccount(item))
      }
    } catch {
      accounts.value = []
    }
  }

  const persist = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts.value))
  }

  const addAccount = () => {
    accounts.value.push(createEmptyAccount())
  }

  const removeAccount = (id: string) => {
    accounts.value = accounts.value.filter((item) => item.id !== id)
  }

  watch(accounts, persist, { deep: true })

  load()

  return {
    accounts,
    addAccount,
    removeAccount,
  }
})
