import { Link, useNavigate } from 'react-router-dom'

function FilmCard({ film, onDelete, onFavorite }) {
  const navigate = useNavigate()

  return (
    <article className="film-card">
      <Link className="film-card-link" to={`/films/${film.id}`}>
        {film.image ? (
          <img
            className="film-poster"
            src={film.image}
            alt={`Affiche du film ${film.title}`}
          />
        ) : null}

        <div className="film-card-content">
          <h2>{film.title}</h2>
          <p><strong>Année :</strong> {film.year}</p>
          <p><strong>Genre :</strong> {film.genre}</p>
          <p><strong>Réalisateur :</strong> {film.director}</p>
          <p><strong>Durée :</strong> {film.duration}</p>
          <p className="film-description">{film.description}</p>
        </div>
      </Link>

      {film.videoUrl && (
        <a
          className="video-link"
          href={film.videoUrl}
          target="_blank"
          rel="noreferrer"
        >
          Voir le film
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
          onClick={() => onDelete(film.id)}
        >
          Supprimer
        </button>
      </div>
    </article>
  )
}

export default FilmCard
