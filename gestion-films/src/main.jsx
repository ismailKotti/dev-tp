import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { FournisseurFilms } from './context/FilmsContext'
import { FournisseurFavoris } from './context/FavoritesContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <FournisseurFilms>
        <FournisseurFavoris>
          <App />
        </FournisseurFavoris>
      </FournisseurFilms>
    </BrowserRouter>
  </StrictMode>
)
