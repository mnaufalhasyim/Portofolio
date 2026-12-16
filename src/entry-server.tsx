import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import type { Lang } from './i18n'

// Dipakai scripts/prerender.mjs saat build, bukan di browser
export const render = (lang: Lang) =>
  renderToString(
    <StrictMode>
      <App lang={lang} />
    </StrictMode>,
  )
