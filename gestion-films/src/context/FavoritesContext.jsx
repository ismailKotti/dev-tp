import { createContext, useContext, useEffect, useState } from 'react'

const ContexteFavoris = createContext(null)
const CLE_FAVORIS = 'films_favoris'

function chargerFavorisEnregistres() {
  try {
    const donnees = localStorage.getItem(CLE_FAVORIS)
    const liste = donnees ? JSON.parse(donnees) : []
    return Array.isArray(liste) ? liste : []
  } catch {
    return []
  }
}

export function FournisseurFavoris({ children }) {
  const [favorisIds, setFavorisIds] = useState(chargerFavorisEnregistres)

  useEffect(() => {
    localStorage.setItem(CLE_FAVORIS, JSON.stringify(favorisIds))
  }, [favorisIds])

  function estFavori(id) {
    return favorisIds.includes(String(id))
  }

  function basculerFavori(id) {
    const idTexte = String(id)
    setFavorisIds((listeActuelle) => {
      if (listeActuelle.includes(idTexte)) {
        return listeActuelle.filter((element) => element !== idTexte)
      }
      return [...listeActuelle, idTexte]
    })
  }

  function retirerFavori(id) {
    const idTexte = String(id)
    setFavorisIds((listeActuelle) =>
      listeActuelle.filter((element) => element !== idTexte)
    )
  }

  return (
    <ContexteFavoris.Provider
      value={{
        favorisIds,
        nombreFavoris: favorisIds.length,
        estFavori,
        basculerFavori,
        retirerFavori,
      }}
    >
      {children}
    </ContexteFavoris.Provider>
  )
}

export function utiliserFavoris() {
  return useContext(ContexteFavoris)
}
