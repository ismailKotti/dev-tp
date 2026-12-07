import { useState } from 'react'
import './FilmForm.css'

function FilmForm({
  onSubmit,
  onCancel,
  initialFilm = {},
  submitLabel = 'Ajouter le film',
}) {
  const [title, setTitle] = useState(initialFilm.title || '')
  const [year, setYear] = useState(initialFilm.year || '')
  const [duration, setDuration] = useState(initialFilm.duration || '')
  const [genre, setGenre] = useState(initialFilm.genre || '')
  const [director, setDirector] = useState(initialFilm.director || '')
  const [image, setImage] = useState(initialFilm.image || '')
  const [videoUrl, setVideoUrl] = useState(initialFilm.videoUrl || '')
  const [description, setDescription] = useState(initialFilm.description || '')

  function handleImageChange(e) {
    const file = e.target.files[0]
    if (!file) return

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
        <label>Année :</label>
        <input
          type="number"
          placeholder="Ex : 2010"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />
      </div>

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

      <div className="film-form-actions">
        <button type="submit" className="film-form-submit">
          {submitLabel}
        </button>

        {onCancel && (
          <button
            type="button"
            className="film-form-cancel"
            onClick={onCancel}
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  )
}

export default FilmForm
