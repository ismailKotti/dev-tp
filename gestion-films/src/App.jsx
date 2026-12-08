import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import FilmList from './pages/FilmList'
import FilmDetail from './pages/FilmDetail'
import AddFilm from './pages/AddFilm'
import EditFilm from './pages/EditFilm'
import Favorites from './pages/Favorites'
import NotFound from './pages/NotFound'
import avatarPoster from './assets/avatar.jpg'
import jokerPoster from './assets/joker.jpg'
import titanicPoster from './assets/titanic.jpg'

const initialFilms = [
  {
    id: 1,
    title: 'Avatar',
    year: 2009,
    genre: 'Science-fiction',
    director: 'James Cameron',
    duration: '2h 42min',
    description: 'Un humain découvre la planète Pandora.',
    image: avatarPoster,
    videoUrl:
      'https://www.egybest.co.in/titles/4812/hd-mtrgm-avatar-the-last-airbender-2024-mslsl',
    favorite: false,
  },
  {
    id: 2,
    title: 'Joker',
    year: 2019,
    genre: 'Drame / Thriller',
    director: 'Todd Phillips',
    duration: '2h 02min',
    description: "L'histoire d'Arthur Fleck.",
    image: jokerPoster,
    videoUrl: 'https://www.egybest.co.in/titles/88/hd-mtrgm-joker-2019-fylm',
    favorite: false,
  },
  {
    id: 3,
    title: 'Titanic',
    year: 1997,
    genre: 'Romance / Drame',
    director: 'James Cameron',
    duration: '3h 14min',
    description: "Une histoire d'amour à bord du Titanic.",
    image: titanicPoster,
    videoUrl: 'https://www.egybest.co.in/watch/2882',
    favorite: false,
  },
]

function getInitialFilms() {
  const saved = localStorage.getItem('films')
  if (!saved) {
    return initialFilms
  }

  const list = JSON.parse(saved)
  for (let i = 0; i < list.length; i++) {
    for (let j = 0; j < initialFilms.length; j++) {
      if (list[i].id === initialFilms[j].id && initialFilms[j].videoUrl) {
        list[i].videoUrl = initialFilms[j].videoUrl
      }
    }
  }
  return list
}

function App() {
  const [films, setFilms] = useState(getInitialFilms)

  useEffect(() => {
    localStorage.setItem('films', JSON.stringify(films))
  }, [films])

  function ajouterFilm(nouveauFilm) {
    const filmAvecId = {
      ...nouveauFilm,
      id: Date.now(),
      favorite: false,
    }
    setFilms([filmAvecId, ...films])
  }

  function supprimerFilm(id) {
    setFilms(films.filter((film) => film.id !== id))
  }

  function modifierFilm(filmModifie) {
    setFilms(
      films.map((film) => (film.id === filmModifie.id ? filmModifie : film))
    )
  }

  function favorisFilm(id) {
    setFilms(
      films.map((film) => {
        if (film.id === id) {
          return { ...film, favorite: !film.favorite }
        }
        return film
      })
    )
  }

  return (
    <div>
      <Navbar
        nombreFavoris={films.filter((film) => film.favorite).length}
      />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/films"
            element={
              <FilmList
                films={films}
                onDelete={supprimerFilm}
                onFavorite={favorisFilm}
              />
            }
          />

          <Route
            path="/films/ajouter"
            element={<AddFilm onAddFilm={ajouterFilm} />}
          />

          <Route
            path="/films/modifier/:id"
            element={<EditFilm films={films} onEditFilm={modifierFilm} />}
          />

          <Route
            path="/films/:id"
            element={
              <FilmDetail
                films={films}
                onDelete={supprimerFilm}
                onFavorite={favorisFilm}
              />
            }
          />

          <Route
            path="/favoris"
            element={
              <Favorites
                films={films}
                onDelete={supprimerFilm}
                onFavorite={favorisFilm}
              />
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
