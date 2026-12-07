function FilmCard({ film, onDelete, onFavorite, onEdit }) {
  const cardContent = (
    <>
      {film.image && (
        <img
          className="film-poster"
          src={film.image}
          alt={`Affiche du film ${film.title}`}
        />
      )}

      <div className="film-card-content">
        <h2>{film.title}</h2>
        <p><strong>Année :</strong> {film.year}</p>
        <p><strong>Genre :</strong> {film.genre}</p>
        <p><strong>Réalisateur :</strong> {film.director}</p>
        <p><strong>Durée :</strong> {film.duration}</p>
        <p className="film-description">{film.description}</p>
      </div>
    </>
  )

  return (
    <article className="film-card">
      {film.videoUrl ? (
        <a
          className="film-card-link"
          href={film.videoUrl}
          target="_blank"
          rel="noreferrer"
        >
          {cardContent}
        </a>
      ) : (
        cardContent
      )}

      <div className="film-card-actions">
        <button
          className="edit-button"
          type="button"
          onClick={() => onEdit && onEdit(film)}
        >
          Modifier
        </button>

        <button
          className="favorite-button"
          type="button"
          onClick={() => onFavorite && onFavorite(film.id)}
        >
          {film.favorite ? '❤️ Favori' : '🤍 Favoris'}
        </button>

        <button
          className="delete-button"
          type="button"
          onClick={() => onDelete && onDelete(film.id)}
        >
          Supprimer
        </button>
      </div>
    </article>
  )
}

export default FilmCard
