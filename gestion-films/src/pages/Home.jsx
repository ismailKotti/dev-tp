import { useNavigate } from 'react-router-dom'
import './Home.css'
import heroImage from '../assets/hero.png'

function Home() {
  const navigate = useNavigate()

  return (
    <section className="home">
      <div className="home-content">
        <h1 className="home-title">🎬 Gestion Films</h1>
        <p className="home-text">
          Découvrez notre collection de films, ajoutez vos titres préférés et
          enregistrez vos favoris facilement en un seul endroit.
        </p>
        <button
          type="button"
          className="home-btn"
          onClick={() => navigate('/films')}
        >
          Découvrir les films
        </button>
      </div>
      <img className="home-illustration" src={heroImage} alt="Illustration Gestion Films" />
    </section>
  )
}

export default Home
