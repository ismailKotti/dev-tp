import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="not-found">
      <h1>404 - Page introuvable</h1>
      <p>Oups ! La page que vous recherchez n existe pas.</p>
      <Link className="home-btn" to="/">
        Retour à l accueil
      </Link>
    </section>
  )
}

export default NotFound
