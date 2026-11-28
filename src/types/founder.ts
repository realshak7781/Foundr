export interface FounderContact {
  email: string
  label?: string
  roleOrTitle?: string
}

export interface FounderEntry {
  id: string
  contacts: FounderContact[]
  company: string
  domain: string
  type: string
  location?: string
  remotePolicy?: string
  experienceRequired?: string
}
