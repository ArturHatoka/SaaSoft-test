export type AccountType = 'LDAP' | 'LOCAL'

export interface AccountLabel {
  text: string
}

export interface AccountRecord {
  id: string
  labelInput: string
  labels: AccountLabel[]
  type: AccountType | ''
  login: string
  password: string | null
}