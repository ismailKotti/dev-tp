import { useNavigate } from 'react-router-dom'
import FilmForm from '../components/FilmForm'

function AddFilm({ onAddFilm }) {
  const navigate = useNavigate()

  function handleAdd(newFilm) {
    onAddFilm(newFilm)
    navigate('/films')
  }

  return (
    <section className="add-film-section">
      <h1>Ajouter un film</h1>
      <FilmForm onSubmit={handleAdd} onCancel={() => navigate('/films')} />
    </section>
  )
}

export default AddFilm
