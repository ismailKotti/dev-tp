import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import FilmList from './pages/FilmList'
import AddFilm from './pages/AddFilm'
import EditFilm from './pages/EditFilm'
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
    videoUrl: 'https://www.egybest.co.in/titles/4812/hd-mtrgm-avatar-the-last-airbender-2024-mslsl', 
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
<<<<<<< HEAD
  const [activePage, setActivePage] = useState(
    localStorage.getItem('activePage') || 'accueil'
  )
  const [films, setFilms] = useState(getInitialFilms)
=======
  const [activePage, setActivePage] = useState(() => {
    const savedPage = localStorage.getItem('activePage')
    return VALID_PAGES.includes(savedPage) ? savedPage : 'accueil'
  })

  const [films, setFilms] = useState(() => {
    try {
      const savedFilms = localStorage.getItem('films')
      const parsedFilms = savedFilms ? JSON.parse(savedFilms) : null
      return Array.isArray(parsedFilms) ? parsedFilms : initialFilms
    } catch {
      return initialFilms
    }
  })
  const [filmEdite, setFilmEdite] = useState(null)
>>>>>>> 41937b384e33011239bb395d04998c6a8b917d5a

  useEffect(() => {
    localStorage.setItem('activePage', activePage)
  }, [activePage])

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

  function ouvrirEdition(film) {
    setFilmEdite(film)
    setActivePage('modifier')
  }

  function modifierFilm(filmModifie) {
    setFilms(
      films.map((film) => (
        film.id === filmModifie.id ? filmModifie : film
      ))
    )
    setFilmEdite(null)
    setActivePage('films')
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

  const favoriteFilms = films.filter((film) => film.favorite)

  return (
    <div>
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main className="app-main">
        {activePage === 'accueil' && <Home setActivePage={setActivePage} />}

        {activePage === 'films' && (
          <FilmList
            films={films}
            onDelete={supprimerFilm}
            onFavorite={favorisFilm}
            onEdit={ouvrirEdition}
          />
        )}

        {activePage === 'ajouter' && (
          <AddFilm onAddFilm={ajouterFilm} setActivePage={setActivePage} />
        )}

        {activePage === 'modifier' && filmEdite && (
          <EditFilm
            film={filmEdite}
            onEditFilm={modifierFilm}
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'favoris' && (
          <FilmList
            title="Mes Favoris"
            films={favoriteFilms}
            onDelete={supprimerFilm}
            onFavorite={favorisFilm}
            onEdit={ouvrirEdition}
            emptyMessage="Aucun film dans vos favoris."
          />
        )}
      </main>
    </div>
  )
}

export default App
