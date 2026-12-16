import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Hasil build sudah berisi HTML (scripts/prerender.mjs) → cukup dihidupkan. Di dev server root masih kosong.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
