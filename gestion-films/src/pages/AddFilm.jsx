import FilmForm from '../components/FilmForm'

function AddFilm({ onAddFilm, setActivePage }) {
  function handleAdd(newFilm) {
    onAddFilm(newFilm)
    setActivePage('films')
  }

  return (
    <section className="add-film-section">
      <h1>Ajouter un film</h1>
      <FilmForm onSubmit={handleAdd} />
    </section>
  )
}

export default AddFilm
