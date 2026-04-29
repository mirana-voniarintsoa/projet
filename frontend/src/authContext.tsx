import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import { login as apiLogin, logout as apiLogout, me, type AuthUser } from './authApi'
import { AuthContext, type AuthContextValue } from './authStore'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('auth_token')
  })
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isAuthenticated = useMemo(() => Boolean(token && user), [token, user])

  useEffect(() => {
    if (!token) return

    let cancelled = false
    ;(async () => {
      try {
        setIsLoading(true)
        setError(null)
        const result = await me(token)
        if (!cancelled) setUser(result.user)
      } catch (e) {
        if (!cancelled) {
          setUser(null)
          setToken(null)
          localStorage.removeItem('auth_token')
          setError(e instanceof Error ? e.message : 'Session invalide')
        }
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [token])

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await apiLogin(email, password)
      localStorage.setItem('auth_token', result.token)
      setToken(result.token)
      setUser(result.user)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur de connexion')
      throw e
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    if (!token) {
      setUser(null)
      localStorage.removeItem('auth_token')
      return
    }

    setIsLoading(true)
    setError(null)
    try {
      await apiLogout(token)
    } catch {
      // Même si l’API échoue, on nettoie côté UI.
    } finally {
      localStorage.removeItem('auth_token')
      setToken(null)
      setUser(null)
      setIsLoading(false)
    }
  }, [token])

  const value: AuthContextValue = useMemo(
    () => ({
      token,
      user,
      isAuthenticated,
      isLoading,
      error,
      login,
      logout,
    }),
    [token, user, isAuthenticated, isLoading, error, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
