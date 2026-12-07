import { useState } from 'react'
import './FilmForm.css'

const EMPTY_FORM = {
  title: '',
  year: '',
  genre: '',
  director: '',
  duration: '',
  image: '',
  description: '',
}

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

  function handleChange(e) {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (
      !formData.title.trim() ||
      !formData.year ||
      !formData.genre.trim() ||
      !formData.director.trim() ||
      !formData.duration.trim() ||
      !formData.description.trim()
    ) {
      setError('Veuillez remplir tous les champs obligatoires.')
      return
    }

    onSubmit({
      title: formData.title.trim(),
      year: Number(formData.year),
      genre: formData.genre.trim(),
      director: formData.director.trim(),
      duration: formData.duration.trim(),
      image: formData.image.trim(),
      description: formData.description.trim(),
    })

    setFormData(EMPTY_FORM)
    setError('')
  }

  return (
    <form className="film-form" onSubmit={handleSubmit}>
      {error && <p className="film-form-error">{error}</p>}

      <div className="film-form-group">
        <label htmlFor="title">Titre *</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="Ex : Inception"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="film-form-row">
        <div className="film-form-group">
          <label htmlFor="year">Année *</label>
          <input
            id="year"
            name="year"
            type="number"
            min="1895"
            max="2100"
            placeholder="Ex : 2010"
            value={formData.year}
            onChange={handleChange}
            required
          />
        </div>

        <div className="film-form-group">
          <label htmlFor="duration">Durée *</label>
          <input
            id="duration"
            name="duration"
            type="text"
            placeholder="Ex : 2h 28min"
            value={formData.duration}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="film-form-row">
        <div className="film-form-group">
          <label htmlFor="genre">Genre *</label>
          <input
            id="genre"
            name="genre"
            type="text"
            placeholder="Ex : Science-fiction"
            value={formData.genre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="film-form-group">
          <label htmlFor="director">Réalisateur *</label>
          <input
            id="director"
            name="director"
            type="text"
            placeholder="Ex : Christopher Nolan"
            value={formData.director}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="film-form-group">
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
