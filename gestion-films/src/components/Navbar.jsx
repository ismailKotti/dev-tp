import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar({ nombreFavoris = 0 }) {
  return (
    <nav className="navbar">
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end>
            Accueil
          </NavLink>
        </li>
        <li>
          <NavLink to="/films" end>
            Films
          </NavLink>
        </li>
        <li>
          <NavLink to="/films/ajouter">
            Ajouter
          </NavLink>
        </li>
        <li>
          <NavLink to="/favoris">
            Favoris <span className="navbar-badge">{nombreFavoris}</span>
          </NavLink>
        </li>
      </ul>

      <Link to="/" className="navbar-logo">
        <span>🎬</span>
        <span>Gestion Films</span>
      </Link>
    </nav>
  )
}

export default Navbar
