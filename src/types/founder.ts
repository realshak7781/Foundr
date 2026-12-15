export interface FounderContact {
  email: string
  label?: string
  roleOrTitle?: string
}

export interface FounderEntry {
  id: string
  contacts: FounderContact[]
  company: string
  domain: string | null
  type: string
  location?: string | null
  remotePolicy?: string | null
  experienceRequired?: string | null
}
