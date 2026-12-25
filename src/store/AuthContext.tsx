import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useToast } from '../components/ui'
import { authService, profileService } from '../services'
import type { ElderProfile } from '../types/api'
import {
  SESSION_EXPIRED_EVENT,
  clearSession,
  getSession,
  setSession,
  updateSessionName,
  type ElderSession,
} from '../utils/session'

export type UserRole = 'elder'

export interface AuthUser extends ElderSession {
  role: UserRole
}

export interface AuthContextValue {
  user: AuthUser | null
  profile: ElderProfile | null
  isAuthenticated: boolean
  isLoadingProfile: boolean
  signIn: (email: string, name: string) => void
  signOut: () => Promise<void>
  refreshProfile: () => Promise<ElderProfile | null>
  syncUserName: (name: string) => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const { showToast } = useToast()
  const [user, setUser] = useState<AuthUser | null>(() => {
    const existing = getSession()
    return existing ? { ...existing, role: 'elder' } : null
  })
  const [profile, setProfile] = useState<ElderProfile | null>(null)
  const [isLoadingProfile, setIsLoadingProfile] = useState(false)

  const refreshProfile = useCallback(async (): Promise<ElderProfile | null> => {
    const current = getSession()
    if (!current?.email) {
      setProfile(null)
      return null
    }
    setIsLoadingProfile(true)
    try {
      const res = await profileService.getElderProfile(current.email)
      if (res.status && res.profile) {
        setProfile(res.profile)
        if (res.profile.full_name && res.profile.full_name.trim()) {
          updateSessionName(res.profile.full_name)
          setUser((prev) =>
            prev ? { ...prev, name: res.profile?.full_name?.trim() || prev.name } : prev,
          )
        }
        return res.profile
      }
      return null
    } catch {
      return null
    } finally {
      setIsLoadingProfile(false)
    }
  }, [])

  useEffect(() => {
    if (user?.email) {
      void refreshProfile()
    }
  }, [user?.email, refreshProfile])

  useEffect(() => {
    const handleExpired = () => {
      setUser(null)
      setProfile(null)
      showToast({
        type: 'warning',
        title: 'Session expired',
        description: 'Please sign in again to continue.',
      })
    }
    window.addEventListener(SESSION_EXPIRED_EVENT, handleExpired)
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpired)
  }, [showToast])

  const signIn = useCallback((email: string, name: string) => {
    setSession(email, name)
    setUser({ email: email.trim(), name: name.trim(), isLoggedIn: true, role: 'elder' })
  }, [])

  const syncUserName = useCallback((name: string) => {
    const trimmed = name.trim()
    updateSessionName(trimmed)
    setUser((prev) => (prev ? { ...prev, name: trimmed } : prev))
    setProfile((prev) => (prev ? { ...prev, full_name: trimmed } : prev))
  }, [])

  const signOut = useCallback(async () => {
    try {
      await authService.logout()
    } catch {
      // PHP logout is stateless cleanup; always clear local session regardless of network errors.
    } finally {
      clearSession()
      setUser(null)
      setProfile(null)
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      isAuthenticated: Boolean(user?.isLoggedIn && user.email),
      isLoadingProfile,
      signIn,
      signOut,
      refreshProfile,
      syncUserName,
    }),
    [user, profile, isLoadingProfile, signIn, signOut, refreshProfile, syncUserName],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
