import { useEffect, useMemo, useState, type FormEvent } from 'react'
import './App.css'

import { login, logout, me, type AuthUser } from './authApi'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('auth_token')
  })
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isAuthenticated = useMemo(() => Boolean(token && user), [token, user])

  useEffect(() => {
    if (!token) {
      setUser(null)
      return
    }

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

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    try {
      const result = await login(email, password)
      localStorage.setItem('auth_token', result.token)
      setToken(result.token)
      setUser(result.user)
      setPassword('')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur de connexion')
    } finally {
      setIsLoading(false)
    }
  }

  async function onLogout() {
    if (!token) return
    setIsLoading(true)
    setError(null)
    try {
      await logout(token)
    } catch (e) {
      // Même si l’API échoue, on nettoie côté UI.
    } finally {
      localStorage.removeItem('auth_token')
      setToken(null)
      setUser(null)
      setIsLoading(false)
    }
  }

  return (
    <>
      <section id="center">
        <div>
          <h1>Connexion</h1>
          <p>Login via l’API du backend (Laravel).</p>
        </div>

        {error ? <p className="error">{error}</p> : null}

        {isAuthenticated ? (
          <div className="card">
            <p>
              Connecté en tant que <strong>{user?.nom}</strong> ({user?.email})
            </p>
            <button
              type="button"
              className="counter"
              onClick={onLogout}
              disabled={isLoading}
            >
              Se déconnecter
            </button>
          </div>
        ) : (
          <form className="card" onSubmit={onSubmit}>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                disabled={isLoading}
              />
            </label>

            <label className="field">
              <span>Mot de passe</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                disabled={isLoading}
              />
            </label>

            <button type="submit" className="counter" disabled={isLoading}>
              {isLoading ? 'Connexion…' : 'Se connecter'}
            </button>
          </form>
        )}

        {!token && isLoading ? <p>Chargement…</p> : null}
      </section>
    </>
  )
}

export default App
