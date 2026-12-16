import { HiAcademicCap, HiBookOpen, HiCheckBadge } from 'react-icons/hi2'
import { useT, type T } from '../i18n'

const getGroups = (t: T) => [
  {
    title: t('Education', 'Pendidikan'),
    icon: HiAcademicCap,
    items: [
      { name: 'Universitas Gunadarma', detail: t("Bachelor's Degree in Informatics Engineering", 'S1 Teknik Informatika'), period: '2020 – 2025' },
    ],
  },
  {
    title: t('Training', 'Pelatihan'),
    icon: HiBookOpen,
    items: [
      { name: 'Purwadhika Digital Technology School', detail: 'Full Stack Web Developer', period: t('Oct 2024 – Feb 2025', 'Okt 2024 – Feb 2025') },
      { name: 'PT Arkatama Multi Solusindo', detail: 'Full Stack Web Developer · Kampus Merdeka', period: 'Feb 2023 – Jun 2023' },
    ],
  },
  {
    title: t('Certification', 'Sertifikasi'),
    icon: HiCheckBadge,
    items: [
      { name: 'Junior Web Developer', detail: 'LSP Teknologi Digital – BNSP', period: 'Jul 2023' },
      { name: t('Graphic Design', 'Desain Grafis'), detail: 'LSP Teknologi Digital – BNSP', period: 'Jul 2024' },
    ],
  },
]

const Education = () => {
  const t = useT()

  return (
    <section id="education" className="section border-t border-line">
      <div className="container-page">
        <p data-reveal className="eyebrow">04</p>
        <h2 data-reveal className="text-3xl font-bold sm:text-4xl lg:text-5xl">{t('Education & Certification', 'Pendidikan & Sertifikasi')}</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {getGroups(t).map(({ title, icon: Icon, items }) => (
            <div key={title} data-reveal className="card relative overflow-hidden p-6">
              <Icon aria-hidden className="pointer-events-none absolute -bottom-6 -right-6 size-32 text-accent/[0.10]" />
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-white shadow-md shadow-accent/25">
                  <Icon aria-hidden size={22} />
                </span>
                <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-accent">{title}</h3>
              </div>
              <ul className="relative mt-6 space-y-6 border-l-2 border-accent/40 pl-5">
                {items.map((i) => (
                  <li key={i.name} className="relative">
                    <span aria-hidden className="absolute -left-[28px] top-1.5 size-3.5 rounded-full bg-accent ring-4 ring-accent-soft" />
                    <p className="text-lg font-semibold leading-snug text-ink">{i.name}</p>
                    <p className="mt-1 text-muted">{i.detail}</p>
                    <p className="mt-2 inline-block rounded-full border border-accent-line bg-accent-soft px-2.5 py-0.5 text-sm font-medium tabular-nums text-accent">{i.period}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
