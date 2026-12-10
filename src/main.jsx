import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './style.css'
import './i18n'
import App from './App.jsx'
import '@hws/cookie-consent'

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
const root = document.getElementById('app')
if (root.dataset.prerendered === 'offers') hydrateRoot(root, app)
else createRoot(root).render(app)
