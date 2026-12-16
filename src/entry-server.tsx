import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

// Dipakai scripts/prerender.mjs saat build, bukan di browser
export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
