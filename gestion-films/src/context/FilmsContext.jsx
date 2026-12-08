import { createContext, useContext, useEffect, useState } from 'react'
import {
  ajouterFilmApi,
  modifierFilmApi,
  recupererFilms,
  supprimerFilmApi,
} from '../api/filmsApi'

const ContexteFilms = createContext(null)

export function FournisseurFilms({ children }) {
  const [films, setFilms] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  async function chargerFilms() {
    setChargement(true)
    setErreur('')
    try {
      const donnees = await recupererFilms()
      setFilms(donnees)
    } catch (err) {
      setErreur(
        err.message ||
          "Impossible de contacter l'API (http://localhost:3000/films)."
      )
    } finally {
      setChargement(false)
    }
  }

  useEffect(() => {
    chargerFilms()
  }, [])

  async function ajouterFilm(nouveauFilm) {
    const filmCree = await ajouterFilmApi(nouveauFilm)
    setFilms((listeActuelle) => [...listeActuelle, filmCree])
    return filmCree
  }

  async function modifierFilm(id, filmModifie) {
    const filmMisAJour = await modifierFilmApi(id, filmModifie)
    setFilms((listeActuelle) =>
      listeActuelle.map((film) =>
        String(film.id) === String(id) ? filmMisAJour : film
      )
    )
    return filmMisAJour
  }

  async function supprimerFilm(id) {
    await supprimerFilmApi(id)
    setFilms((listeActuelle) =>
      listeActuelle.filter((film) => String(film.id) !== String(id))
    )
  }

  return (
    <ContexteFilms.Provider
      value={{
        films,
        chargement,
        erreur,
        chargerFilms,
        ajouterFilm,
        modifierFilm,
        supprimerFilm,
      }}
    >
      {children}
    </ContexteFilms.Provider>
  )
}

export function utiliserFilms() {
  return useContext(ContexteFilms)
}
