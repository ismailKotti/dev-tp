<<<<<<< HEAD
function FilmCard({ film, onDelete, onFavorite }) {
  const cardContent = (
    <>
=======
function FilmCard({ film, onDelete, onFavorite, onEdit }) {
  return (
    <article className="film-card">
>>>>>>> 41937b384e33011239bb395d04998c6a8b917d5a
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

<<<<<<< HEAD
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
=======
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
>>>>>>> 41937b384e33011239bb395d04998c6a8b917d5a

      <div className="film-card-actions">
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
