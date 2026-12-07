import { Link, useNavigate, useParams } from 'react-router-dom'
import FilmForm from '../components/FilmForm'

function EditFilm({ films, onEditFilm }) {
  const { id } = useParams()
  const navigate = useNavigate()

  const film = films.find((item) => String(item.id) === id)

  if (!film) {
    return (
      <section className="film-not-found">
        <h1>Film introuvable</h1>
        <p>Ce film n&apos;existe pas ou a été supprimé.</p>
        <Link className="home-btn" to="/films">
          Retour à la liste des films
        </Link>
      </section>
    )
  }

  function handleEdit(filmModifie) {
    onEditFilm({ ...film, ...filmModifie })
    navigate(`/films/${film.id}`)
  }

  return (
    <section className="edit-film-section">
      <h1>Modifier un film</h1>
      <FilmForm
        initialFilm={film}
        onSubmit={handleEdit}
        submitLabel="Enregistrer les modifications"
        onCancel={() => navigate(`/films/${film.id}`)}
      />
    </section>
  )
}

export default EditFilm
