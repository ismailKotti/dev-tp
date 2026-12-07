import { Link, useParams } from 'react-router-dom'
import './notfound.css'

function NotFound() {
  return (
    <section>
      <h1>404</h1>
      <p>oups! La page que vous recherchez n'existe pas.</p>
      <Link to="/">Retour à l'acceuil</Link>
      
    </section>
  )
}

export default NotFound