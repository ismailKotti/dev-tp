import { Link, useNavigate, useParams } from 'react-router-dom'

function FilmDetail({ films, onDelete, onFavorite }) {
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

  function handleDelete() {
    onDelete(film.id)
    navigate('/films')
  }

  return (
    <section className="film-detail">
      {film.image && (
        <img
          className="film-detail-poster"
          src={film.image}
          alt={`Affiche du film ${film.title}`}
        />
      )}

      <div className="film-detail-info">
        <h1>{film.title}</h1>
        <p><strong>Année :</strong> {film.year}</p>
        <p><strong>Genre :</strong> {film.genre}</p>
        <p><strong>Réalisateur :</strong> {film.director}</p>
        <p><strong>Durée :</strong> {film.duration}</p>
        <p className="film-detail-description">{film.description}</p>

        {film.videoUrl && (
          <a
            className="video-link"
            href={film.videoUrl}
            target="_blank"
            rel="noreferrer"
          >
            ▶ Regarder le film
          </a>
        )}

        <div className="film-card-actions">
          <button
            className="edit-button"
            type="button"
            onClick={() => navigate(`/films/modifier/${film.id}`)}
          >
            Modifier
          </button>

          <button
            className="favorite-button"
            type="button"
            onClick={() => onFavorite(film.id)}
          >
            {film.favorite ? '❤️ Favori' : '🤍 Favoris'}
          </button>

          <button
            className="delete-button"
            type="button"
            onClick={handleDelete}
          >
            Supprimer
          </button>
        </div>

        <Link className="back-link" to="/films">
          ← Retour à la liste des films
        </Link>
      </div>
    </section>
  )
}

export default FilmDetail
