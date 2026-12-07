import { useState } from 'react'
import './FilmForm.css'

function FilmForm({ onSubmit }) {
  const [title, setTitle] = useState('')
  const [year, setYear] = useState('')
  const [duration, setDuration] = useState('')
  const [genre, setGenre] = useState('')
  const [director, setDirector] = useState('')
  const [image, setImage] = useState('')
  const [videoUrl, setVideoUrl] = useState('')
  const [description, setDescription] = useState('')

<<<<<<< HEAD
  function handleImageChange(e) {
    const file = e.target.files[0]
    if (!file) return
=======
function FilmForm({
  onSubmit,
  onCancel,
  initialFilm = EMPTY_FORM,
  submitLabel = 'Ajouter le film',
}) {
  const [formData, setFormData] = useState(() => ({
    ...EMPTY_FORM,
    ...initialFilm,
    year: initialFilm.year || '',
  }))
  const [error, setError] = useState('')
>>>>>>> 41937b384e33011239bb395d04998c6a8b917d5a

    const reader = new FileReader()
    reader.onload = () => {
      setImage(reader.result)
    }
    reader.readAsDataURL(file)
  }

  function handleSubmit(e) {
    e.preventDefault()

    onSubmit({
      title: title,
      year: year,
      duration: duration,
      genre: genre,
      director: director,
      image: image,
      videoUrl: videoUrl,
      description: description,
    })

    setTitle('')
    setYear('')
    setDuration('')
    setGenre('')
    setDirector('')
    setImage('')
    setVideoUrl('')
    setDescription('')
  }

  return (
    <form className="film-form" onSubmit={handleSubmit}>
      <div className="film-form-group">
        <label>Titre :</label>
        <input
          type="text"
          placeholder="Ex : Inception"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="film-form-group">
<<<<<<< HEAD
        <label>Année :</label>
        <input
          type="number"
          placeholder="Ex : 2010"
          value={year}
          onChange={(e) => setYear(e.target.value)}
=======
        <label htmlFor="image">Affiche du film (URL ou chemin, optionnel)</label>
        <input
          id="image"
          name="image"
          type="text"
          placeholder="URL ou chemin de l'affiche"
          value={formData.image}
          onChange={handleChange}
        />
      </div>

      <div className="film-form-group">
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          name="description"
          rows="4"
          placeholder="Résumé du film..."
          value={formData.description}
          onChange={handleChange}
>>>>>>> 41937b384e33011239bb395d04998c6a8b917d5a
          required
        />
      </div>

<<<<<<< HEAD
      <div className="film-form-group">
        <label>Durée :</label>
        <input
          type="text"
          placeholder="Ex : 2h 28min"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          required
        />
      </div>
=======
      <div className="film-form-actions">
        <button type="submit" className="film-form-submit">
          {submitLabel}
        </button>
>>>>>>> 41937b384e33011239bb395d04998c6a8b917d5a

      <div className="film-form-group">
        <label>Genre :</label>
        <input
          type="text"
          placeholder="Ex : Science-fiction"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
        />
      </div>

      <div className="film-form-group">
        <label>Réalisateur :</label>
        <input
          type="text"
          placeholder="Ex : Christopher Nolan"
          value={director}
          onChange={(e) => setDirector(e.target.value)}
          required
        />
      </div>

      <div className="film-form-group">
        <label>Image :</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {image && (
          <img className="film-form-preview" src={image} alt="Aperçu" />
        )}
      </div>

      <div className="film-form-group">
        <label>Lien vidéo :</label>
        <input
          type="url"
          placeholder="https://www.youtube.com/watch?v=..."
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
        />
      </div>

      <div className="film-form-group">
        <label>Description :</label>
        <textarea
          rows="4"
          placeholder="Résumé du film..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="film-form-submit">
        Ajouter le film
      </button>
    </form>
  )
}

export default FilmForm
