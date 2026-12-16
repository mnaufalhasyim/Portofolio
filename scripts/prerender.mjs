// Mengisi dist/index.html dengan HTML halaman, supaya mesin pencari dan bot
// bisa membaca isinya tanpa menjalankan JavaScript.
import { readFileSync, writeFileSync } from 'node:fs'
import { render } from '../node_modules/.prerender/entry-server.js'

const file = 'dist/index.html'
const slot = '<div id="root"></div>'
const page = readFileSync(file, 'utf8')
const html = render()

if (!page.includes(slot)) throw new Error(`prerender: ${slot} tidak ditemukan di ${file}`)
if (!html.includes('<h1')) throw new Error('prerender: hasil render tidak memuat <h1>')

writeFileSync(file, page.replace(slot, () => `<div id="root">${html}</div>`))
console.log(`prerender: ${(html.length / 1024).toFixed(1)} KB HTML ditulis ke ${file}`)
