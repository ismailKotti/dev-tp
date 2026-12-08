const URL_API = 'http://localhost:3000/films'

export async function recupererFilms() {
  const reponse = await fetch(URL_API)
  if (!reponse.ok) {
    throw new Error('Impossible de récupérer la liste des films.')
  }
  return reponse.json()
}

export async function recupererFilmParId(id) {
  const reponse = await fetch(`${URL_API}/${id}`)
  if (reponse.status === 404) {
    return null
  }
  if (!reponse.ok) {
    throw new Error('Impossible de récupérer les détails du film.')
  }
  return reponse.json()
}

export async function ajouterFilmApi(nouveauFilm) {
  const reponse = await fetch(URL_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(nouveauFilm),
  })
  if (!reponse.ok) {
    throw new Error("Impossible d'ajouter le film.")
  }
  return reponse.json()
}

export async function modifierFilmApi(id, filmModifie) {
  const reponse = await fetch(`${URL_API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(filmModifie),
  })
  if (!reponse.ok) {
    throw new Error('Impossible de modifier le film.')
  }
  return reponse.json()
}

export async function supprimerFilmApi(id) {
  const reponse = await fetch(`${URL_API}/${id}`, {
    method: 'DELETE',
  })
  if (!reponse.ok) {
    throw new Error('Impossible de supprimer le film.')
  }
}
