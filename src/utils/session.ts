export interface ElderSession {
  email: string
  name: string
  isLoggedIn: boolean
}

const SESSION_KEY = 'elder_ease_session'
export const SESSION_EXPIRED_EVENT = 'ee:session-expired'

export function getSession(): ElderSession | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<ElderSession>
    if (!parsed.isLoggedIn || !parsed.email) return null
    return {
      email: parsed.email,
      name: parsed.name ?? '',
      isLoggedIn: true,
    }
  } catch {
    return null
  }
}

export function setSession(email: string, name: string): void {
  const session: ElderSession = { email: email.trim(), name: name.trim(), isLoggedIn: true }
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function updateSessionName(name: string): void {
  const current = getSession()
  if (!current) return
  setSession(current.email, name)
}

export function clearSession(): void {
  window.localStorage.removeItem(SESSION_KEY)
}

export function dispatchSessionExpired(): void {
  clearSession()
  window.dispatchEvent(new CustomEvent(SESSION_EXPIRED_EVENT))
}
