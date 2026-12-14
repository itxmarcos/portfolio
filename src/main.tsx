import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/manrope'
import './styles/tokens.css'
import './styles/base.css'
import './styles/navbar.css'
import './styles/home.css'
import './styles/experience.css'
import './styles/contact.css'
import './styles/detail.css'
import App from './App'
import { ThemeProvider } from './theme/ThemeContext'

// Vite exposes the deploy sub-path ("/portfolio/"); the router wants it without the trailing slash.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter basename={basename}>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
