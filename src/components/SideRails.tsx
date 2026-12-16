import { useEffect, useState } from 'react'
import { useT } from '../i18n'
import { socials } from '../socials'

const sections = [
  { id: 'skill', en: 'Skills', idn: 'Keahlian' },
  { id: 'about', en: 'About', idn: 'Tentang' },
  { id: 'experience', en: 'Experience', idn: 'Pengalaman' },
  { id: 'education', en: 'Education', idn: 'Pendidikan' },
  { id: 'work', en: 'Work', idn: 'Project' },
  { id: 'contact', en: 'Contact', idn: 'Kontak' },
]

// Rel kiri (kontak) dan kanan (penunjuk section) — hanya di layar lebar, mengisi ruang di samping konten.
const SideRails = () => {
  const [active, setActive] = useState('')
  const t = useT()

  useEffect(() => {
    // Section yang melewati garis tengah layar dianggap aktif
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <>
      <ul className="fixed bottom-0 left-10 z-20 hidden flex-col items-center gap-2 min-[1440px]:flex 2xl:left-14 2xl:gap-2.5">
        {socials.map(({ href, label, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="grid size-12 place-items-center rounded-full 2xl:size-14 border border-line bg-surface text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white"
            >
              <Icon aria-hidden className="size-[22px] 2xl:size-[26px]" />
            </a>
          </li>
        ))}
        <li aria-hidden className="mt-1 h-24 w-px bg-zinc-300" />
      </ul>

      <nav aria-label={t('Sections', 'Bagian halaman')} className="fixed right-6 top-1/2 z-20 hidden -translate-y-1/2 min-[1400px]:block">
        <ol className="flex flex-col items-end gap-1">
          {sections.map((s, i) => {
            const on = active === s.id
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-label={t(s.en, s.idn)}
                  aria-current={on ? 'true' : undefined}
                  className={`group relative flex h-9 items-center gap-3 font-display text-sm font-bold tabular-nums transition-colors ${on ? 'text-accent' : 'text-body hover:text-accent'}`}
                >
                  <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md border border-line bg-surface px-2 py-1 text-ink opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    {t(s.en, s.idn)}
                  </span>
                  {String(i + 1).padStart(2, '0')}
                  <span className={`h-0.5 rounded-full transition-all duration-300 ${on ? 'w-10 bg-accent' : 'w-5 bg-zinc-400 group-hover:w-7 group-hover:bg-accent'}`} />
                </a>
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}

export default SideRails
