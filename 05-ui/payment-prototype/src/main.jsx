import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Home02Directions from './Home02Directions.jsx'
import './styles.css'

const isDirectionsPage = new URLSearchParams(window.location.search).has('home-directions')
document.title = isDirectionsPage ? 'Arah Visual Beranda · DAMPINGI' : 'Pembayaran · DAMPINGI'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isDirectionsPage ? <Home02Directions /> : <App />}
  </StrictMode>,
)
