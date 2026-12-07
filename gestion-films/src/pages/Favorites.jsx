import FilmList from './FilmList'

function Favorites({ films, onDelete, onFavorite }) {
  const favoriteFilms = films.filter((film) => film.favorite)

  return (
    <FilmList
      title="Mes Favoris"
      films={favoriteFilms}
      onDelete={onDelete}
      onFavorite={onFavorite}
      emptyMessage="Aucun film dans vos favoris."
    />
  )
}

export default Favorites
