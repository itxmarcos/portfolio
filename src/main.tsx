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
import './styles/graphics.css'
import './styles/motion.css'
import App from './App'
import { ThemeProvider } from './theme/ThemeContext'

// Vite's base ("/portfolio/") is the router's base too, final slash included.
// The router then writes the home page as "/portfolio/", which is the address
// the host serves; without the slash it wrote "/portfolio", which only works
// where a server redirects it.
const base = import.meta.env.BASE_URL

// A host normally redirects "/portfolio" to "/portfolio/". Where one does
// not, correct the address here so the router can match it.
if (`${window.location.pathname}/` === base) {
  window.history.replaceState(window.history.state, '', `${base}${window.location.search}${window.location.hash}`)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter basename={base}>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
