import Navbar from '../components/Navbar'
import { useAuth } from '../authStore'

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading, error, logout } = useAuth()

  return (
    <>
      <Navbar />

      <main className="page">
        <header className="page-header">
          <h1>Tableau de bord</h1>
          <p>Vue d’ensemble de votre gestion de stock.</p>
        </header>

        {error ? <p className="error">{error}</p> : null}

        <section className="card page-card">
          {isLoading ? (
            <p>Chargement…</p>
          ) : isAuthenticated ? (
            <>
              <p>
                Bienvenue <strong>{user?.name}</strong> ({user?.email})
              </p>
              <button type="button" className="counter" onClick={logout}>
                Se déconnecter
              </button>
            </>
          ) : (
            <p>Vous n’êtes pas connecté. Allez sur la page Connexion.</p>
          )}
        </section>
      </main>
    </>
  )
}
