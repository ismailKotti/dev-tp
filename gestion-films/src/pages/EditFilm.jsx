import FilmForm from '../components/FilmForm'

function EditFilm({ film, onEditFilm, setActivePage }) {
  function handleEdit(filmModifie) {
    onEditFilm({ ...film, ...filmModifie })
  }

  return (
    <section className="edit-film-section">
      <h1>Modifier un film</h1>
      <FilmForm
        initialFilm={film}
        onSubmit={handleEdit}
        submitLabel="Enregistrer les modifications"
        onCancel={() => setActivePage('films')}
      />
    </section>
  )
}

export default EditFilm