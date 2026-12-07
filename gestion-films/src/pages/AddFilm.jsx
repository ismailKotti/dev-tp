import FilmForm from '../components/FilmForm'

function AddFilm({ onAddFilm, setActivePage }) {
  function handleAdd(newFilm) {
    onAddFilm(newFilm)
    if (setActivePage) {
      setActivePage('films')
    }
  }

  return (
    <section className="add-film-section">
      <h1>Ajouter un film</h1>
      <FilmForm
        onSubmit={handleAdd}
        onCancel={() => setActivePage && setActivePage('films')}
      />
    </section>
  )
}

export default AddFilm
