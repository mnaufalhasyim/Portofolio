import type { IconType } from 'react-icons'
import { HiCodeBracket, HiServerStack, HiSparkles } from 'react-icons/hi2'
import { SiClaude, SiCss3, SiOpenai, SiHtml5, SiExpress, SiJavascript, SiNodedotjs, SiReact, SiTailwindcss } from 'react-icons/si'
import { useT } from '../i18n'

const groups: { title: string; icon: IconType; items: { name: string; icon: IconType; color: string }[] }[] = [
  {
    title: 'Frontend Dev',
    icon: HiCodeBracket,
    items: [
      { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS', icon: SiCss3, color: '#1572B6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#E0B400' },
      { name: 'ReactJS', icon: SiReact, color: '#087EA4' },
      { name: 'Tailwind', icon: SiTailwindcss, color: '#0EA5E9' },
    ],
  },
  {
    title: 'Backend Dev',
    icon: HiServerStack,
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express.js', icon: SiExpress, color: '#18181B' },
    ],
  },
  {
    title: 'AI-assisted Dev',
    icon: HiSparkles,
    items: [
      { name: 'Claude', icon: SiClaude, color: '#D97757' },
      { name: 'ChatGPT', icon: SiOpenai, color: '#10A37F' },
    ],
  },
]

const Skill = () => {
  const t = useT()
  return (
    <section id="skill" className="section border-t border-line">
      <div className="container-page">
        <p data-reveal className="eyebrow">01</p>
        <h2 data-reveal className="text-3xl font-bold sm:text-4xl lg:text-5xl">{t('My Skills', 'Keahlian Saya')}</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          {groups.map(({ title, icon: GroupIcon, items }) => (
            <div key={title} data-reveal className="card relative overflow-hidden p-6 md:first:col-span-2 lg:first:col-span-1">
              <GroupIcon aria-hidden className="pointer-events-none absolute -bottom-6 -right-6 size-32 text-accent/[0.10]" />
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-white shadow-md shadow-accent/25">
                  <GroupIcon aria-hidden size={22} />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="text-sm text-subtle">{items.length} tools</p>
                </div>
              </div>
              <ul className="relative mt-6 flex flex-wrap gap-3">
                {items.map(({ name, icon: Icon, color }) => (
                  <li
                    key={name}
                    style={{ '--brand': color } as React.CSSProperties}
                    className="flex items-center gap-2.5 rounded-lg border border-line bg-canvas px-4 py-2.5 text-base text-body transition-colors hover:border-[color:var(--brand)] hover:bg-surface"
                  >
                    <Icon aria-hidden size={20} color={color} />
                    {name}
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

export default Skill
