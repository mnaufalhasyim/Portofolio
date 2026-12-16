import { HiBriefcase, HiCalendar } from 'react-icons/hi2'
import { useT, type T } from '../i18n'

const getJobs = (t: T) => [
  {
    period: 'Jun 2025 – Nov 2025',
    role: 'Full Stack Web Developer Intern',
    company: 'PT Tata Informasi Asia',
  },
  {
    period: t('Aug 2023 – Dec 2023', 'Agu 2023 – Des 2023'),
    role: 'Full Stack Web Developer Intern',
    company: 'PT Trafoindo Prima Perkasa',
    program: 'Kampus Merdeka',
    desc: t('Person in charge (PIC) of a website development project.', 'Sebagai PIC dalam project pembuatan website.'),
  },
]

const Experience = () => {
  const t = useT()

  return (
    <section id="experience" className="section border-t border-line">
      <div className="container-page">
        <p data-reveal className="eyebrow">03</p>
        <h2 data-reveal className="text-3xl font-bold sm:text-4xl lg:text-5xl">{t('Experience', 'Pengalaman')}</h2>

        <ol className="mt-10 space-y-4">
          {getJobs(t).map((j, i) => (
            <li
              key={j.company}
              data-reveal
              className="card relative grid gap-4 overflow-hidden p-6 sm:grid-cols-[12rem_1fr] sm:gap-8 sm:p-8"
            >
              {i === 0 && <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-accent" />}
              <p className="inline-flex h-fit w-fit items-center gap-2 rounded-full border border-accent-line bg-accent-soft px-3 py-1 text-sm font-medium tabular-nums text-accent">
                <HiCalendar aria-hidden />
                {j.period}
              </p>
              <div className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-white shadow-md shadow-accent/25">
                  <HiBriefcase aria-hidden size={22} />
                </span>
                <div>
                  <h3 className="text-xl font-semibold sm:text-2xl">{j.role}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg text-body">
                    {j.company}
                    {j.program && (
                      <span className="rounded-full border border-accent-line bg-accent-soft px-3 py-0.5 text-sm text-accent">
                        {j.program}
                      </span>
                    )}
                  </p>
                  {j.desc && <p className="mt-3 text-muted">{j.desc}</p>}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
