// Mengisi HTML halaman saat build, supaya mesin pencari dan bot bisa membaca isinya
// tanpa menjalankan JavaScript. Hasil: dist/index.html (Inggris) dan dist/id/index.html (Indonesia).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { render } from '../node_modules/.prerender/entry-server.js'

const site = 'https://www.mnaufalhasyim.my.id/'
const slot = '<div id="root"></div>'
const template = readFileSync('dist/index.html', 'utf8')

// Bagian <head> yang berbeda di versi Indonesia: [teks di index.html, penggantinya]
const headId = [
  ['<html lang="en">', '<html lang="id">'],
  [`rel="canonical" href="${site}"`, `rel="canonical" href="${site}id/"`],
  [`property="og:url" content="${site}"`, `property="og:url" content="${site}id/"`],
  ['property="og:locale" content="en_US"', 'property="og:locale" content="id_ID"'],
  ['property="og:locale:alternate" content="id_ID"', 'property="og:locale:alternate" content="en_US"'],
  [
    'Portfolio of Muhammad Naufal Hasyim, a Full-Stack Web Developer working with React.js and Express.js. See projects, internship experience, skills, and contact.',
    'Portofolio Muhammad Naufal Hasyim, Full-Stack Web Developer dengan React.js dan Express.js. Lihat project, pengalaman magang, skill, dan kontak.',
  ],
  [
    'Full-Stack Web Developer portfolio: React.js, Express.js, and AI-assisted web development.',
    'Portofolio Full-Stack Web Developer: React.js, Express.js, dan pengembangan web dengan bantuan AI.',
  ],
]

const swap = (page, from, to) => {
  if (page.split(from).length !== 2) throw new Error(`prerender: harus ada tepat satu "${from}" di index.html`)
  return page.replace(from, () => to)
}

const build = (lang, file, head) => {
  const html = render(lang)
  if (!html.includes('<h1')) throw new Error(`prerender: hasil render ${lang} tidak memuat <h1>`)
  const page = head.reduce((p, [from, to]) => swap(p, from, to), template)
  writeFileSync(file, swap(page, slot, `<div id="root">${html}</div>`))
  console.log(`prerender: ${file} (${(html.length / 1024).toFixed(1)} KB)`)
}

mkdirSync('dist/id', { recursive: true })
build('en', 'dist/index.html', [])
build('id', 'dist/id/index.html', headId)
