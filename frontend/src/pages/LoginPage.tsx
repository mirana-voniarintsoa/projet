import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

import { useAuth } from '../authStore'

export default function LoginPage() {
  const { isAuthenticated, user, isLoading, error, login, logout } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    await login(email, password)
    setPassword('')
  }

  return (
    <section id="center">
      <div>
        <h1>Connexion</h1>
        <p>Login via l’API du backend (Laravel).</p>
        <p>
          <Link to="/">Aller au dashboard</Link>
        </p>
      </div>

      {error ? <p className="error">{error}</p> : null}

      {isAuthenticated ? (
        <div className="card">
          <p>
            Connecté en tant que <strong>{user?.name}</strong> ({user?.email})
          </p>
          <button type="button" className="counter" onClick={logout} disabled={isLoading}>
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
    </section>
  )
}
