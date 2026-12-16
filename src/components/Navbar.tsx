import { useContext, useState } from 'react'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import { LangContext, useT, type T } from '../i18n'

const getLinks = (t: T) => [
  { href: '#about', label: t('About', 'Tentang') },
  { href: '#experience', label: t('Experience', 'Pengalaman') },
  { href: '#work', label: t('Work', 'Project') },
  { href: '#contact', label: t('Contact', 'Kontak') },
]

const LangSwitch = () => {
  const lang = useContext(LangContext)
  const t = useT()
  const option = (code: 'en' | 'id', href: string, name: string) => (
    <a
      href={href}
      hrefLang={code}
      lang={code}
      aria-label={name}
      aria-current={lang === code ? 'true' : undefined}
      className={`grid h-9 w-10 place-items-center rounded-md font-display text-sm font-bold transition-colors ${
        lang === code ? 'bg-accent text-white' : 'text-body hover:text-accent'
      }`}
    >
      {code.toUpperCase()}
    </a>
  )
  return (
    <div role="group" aria-label={t('Language', 'Bahasa')} className="flex rounded-lg border border-line bg-surface p-0.5">
      {option('en', '/', 'English')}
      {option('id', '/id/', 'Bahasa Indonesia')}
    </div>
  )
}

const Logo = () => (
  <span className="flex items-center gap-2.5">
    <span className="grid size-8 place-items-center rounded-lg bg-primary-color font-display text-sm font-bold text-white">
      NH
    </span>
    <span className="font-display text-lg font-semibold tracking-tight text-ink">Naufal Hasyim</span>
  </span>
)

const Navbar = () => {
  const [nav, setNav] = useState(false)
  const t = useT()
  const links = getLinks(t)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur">
        <nav className="container-page flex h-16 items-center justify-between">
          <a href="#top" aria-label={t('Naufal Hasyim — back to top', 'Naufal Hasyim — ke atas')}><Logo /></a>

          <ul className="ml-auto mr-4 hidden gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-md px-4 py-2 text-base text-muted transition-colors hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
          <LangSwitch />
          <button
            type="button"
            onClick={() => setNav(!nav)}
            aria-label={nav ? t('Close menu', 'Tutup menu') : t('Open menu', 'Buka menu')}
            aria-expanded={nav}
            aria-controls="mobile-menu"
            className="-mr-2 grid size-11 place-items-center rounded-md text-body md:hidden"
          >
            {nav ? <HiXMark size={24} /> : <HiBars3 size={24} />}
          </button>
          </div>
        </nav>
      </header>

      {/* Di luar <header>: backdrop-blur bikin `fixed` di dalamnya ikut ukuran header. */}
      <div
        id="mobile-menu"
        className={`fixed inset-y-0 left-0 z-50 w-[70%] max-w-xs border-r border-line bg-surface p-6 shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          nav ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Logo />
        <ul className="mt-8 space-y-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setNav(false)}
                tabIndex={nav ? 0 : -1}
                className="block rounded-md px-3 py-3 text-lg text-body hover:bg-zinc-100 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Navbar
