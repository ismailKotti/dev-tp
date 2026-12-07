import { useState } from 'react'
import FilmCard from '../components/FilmCard'

function FilmList({
  films = [],
  onDelete,
  onFavorite,
  onEdit,
  title = 'Ma Bibliothèque de Films',
  emptyMessage = 'Aucun film à afficher.',
}) {
  const [search, setSearch] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')
  const genres = []

  for (let i = 0; i < films.length; i += 1) {
    if (films[i].genre) {
      const filmGenres = films[i].genre.split('/')

      for (let j = 0; j < filmGenres.length; j += 1) {
        const genre = filmGenres[j]
        const cleanGenre = genre.trim()

        if (cleanGenre && !genres.includes(cleanGenre)) {
          genres.push(cleanGenre)
        }
      }
    }
  }

  const filteredFilms = films.filter((film) => {
    const matchesTitle = (film.title || '')
      .toLowerCase()
      .includes(search.toLowerCase())
    const matchesGenre = !selectedGenre
      || (film.genre || '').toLowerCase().includes(selectedGenre.toLowerCase())

    return matchesTitle && matchesGenre
  })

  return (
    <section className="film-list-section">
      <h1>{title}</h1>

      <div className="film-filters">
        <label>
          Rechercher par nom :
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Nom du film"
          />
        </label>

        <label>
          Filtrer par genre :
          <select
            value={selectedGenre}
            onChange={(event) => setSelectedGenre(event.target.value)}
          >
            <option value="">Tous les genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </label>
      </div>

      {films.length === 0 ? (
        <p>{emptyMessage}</p>
      ) : filteredFilms.length === 0 ? (
        <p>Aucun film ne correspond à votre recherche.</p>
      ) : (
        <div className="films-list">
          {filteredFilms.map((film) => (
            <FilmCard
              key={film.id}
              film={film}
              onDelete={onDelete}
              onFavorite={onFavorite}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default FilmList
