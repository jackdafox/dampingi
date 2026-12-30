export type DemoProfile = {
  displayName: string
  email: string
}

const demoEmailPattern = /^[^\s@]+@example\.test$/i
const controlCharacterPattern = /[\u0000-\u001F\u007F]/

export function parseDemoProfile(value: unknown): DemoProfile | null {
  if (typeof value !== 'object' || value === null) return null

  const record = value as Record<string, unknown>
  if (typeof record.displayName !== 'string' || typeof record.email !== 'string') return null

  const displayName = record.displayName.trim()
  const email = record.email.trim().toLowerCase()
  if (
    displayName.length < 1
    || displayName.length > 80
    || controlCharacterPattern.test(displayName)
    || email.length > 254
    || !demoEmailPattern.test(email)
  ) {
    return null
  }

  return { displayName, email }
}
