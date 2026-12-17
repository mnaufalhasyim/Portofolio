import juruRapiEn from '../assets/image/juru-rapi-en.webp'
import juruRapiId from '../assets/image/juru-rapi-id.webp'
import pi from '../assets/image/pi.svg'
import samara from '../assets/image/samara-aqiqah.webp'
import trafoindoPm from '../assets/image/trafoindo-login.webp'
import trucarbon from '../assets/image/trucarbon.webp'
import { useT, type T } from '../i18n'

// Tambah project baru di sini. Kalau sudah di-deploy, tambahkan link live.
const getProjects = (t: T) => [
  {
    img: t(juruRapiEn, juruRapiId),
    title: 'Juru Rapi',
    label: t('Freelance · Service Website', 'Freelance · Website Jasa'),
    desc: t(
      'The website for my freelance service, which builds websites, chat bots, and apps for small businesses. The layered scenery is drawn entirely in code, moves with the scroll, and changes color with the time of day. Available in Indonesian and English.',
      'Website untuk jasa freelance saya: pembuatan website, bot balas chat otomatis, dan aplikasi untuk UMKM. Pemandangannya digambar dengan kode, bergerak mengikuti scroll, dan warnanya berganti sesuai jam pengunjung. Tersedia dalam bahasa Indonesia dan Inggris.',
    ),
    topics: ['Astro', 'TypeScript', 'Parallax', t('Bilingual', 'Dua Bahasa')],
  },
  {
    img: trucarbon,
    title: 'TruCarbon',
    label: t('Internship · PT Tata Informasi Asia', 'Magang · PT Tata Informasi Asia'),
    desc: t(
      'A decarbonization platform that helps companies track emissions and sustainability targets. I helped develop the ESG dashboard with React, built API endpoints on the Express.js (Node.js) backend, added client subscription features to the admin panel, and made the company profile website responsive.',
      'Platform dekarbonisasi untuk membantu perusahaan memantau emisi dan target keberlanjutan. Saya ikut mengembangkan dashboard ESG dengan React, membangun endpoint API di backend Express.js (Node.js), menambahkan fitur langganan klien di panel admin, serta membuat tampilan website profilnya responsif.',
    ),
    topics: ['React', 'Express.js', 'Node.js', t('ESG Dashboard', 'Dashboard ESG')],
  },
  {
    img: samara,
    title: 'Samara Aqiqah',
    label: t('Sales Website', 'Website Penjualan'),
    desc: t(
      'A website for buying qurban and aqiqah livestock, complete with a qurban savings program (Tabungan Kurban) and direct ordering via WhatsApp.',
      'Website penjualan hewan qurban dan aqiqah, lengkap dengan program Tabungan Kurban dan pemesanan langsung lewat WhatsApp.',
    ),
    topics: t(['Aqiqah Services', 'Qurban Savings', 'WhatsApp Ordering'], ['Layanan Aqiqah', 'Tabungan Kurban', 'Pemesanan via WhatsApp']),
  },
  {
    img: trafoindoPm,
    title: 'Project Management System',
    label: t('Internship · PT Trafoindo Prima Perkasa', 'Magang · PT Trafoindo Prima Perkasa'),
    desc: t(
      'A Laravel-based internal application for tracking transformer service projects: milestone progress, payment terms, production costs, technician operations, and approvals.',
      'Aplikasi internal berbasis Laravel untuk memantau project servis trafo: progres milestone, termin pembayaran, biaya produksi, kegiatan operasional teknisi, hingga approval.',
    ),
    topics: t(['Laravel', 'Milestones & Progress', 'Payment Terms', 'Approval'], ['Laravel', 'Milestone & Progres', 'Termin Pembayaran', 'Approval']),
  },
  {
    img: pi,
    title: t('Early Childhood Learning Media', 'Media Pembelajaran Anak Usia Dini'),
    label: t('Undergraduate Paper', 'Penulisan Ilmiah'),
    desc: t(
      'Interactive learning media that helps young children learn through play, created for my undergraduate paper.',
      'Media pembelajaran interaktif untuk membantu anak usia dini belajar sambil bermain, dibuat sebagai Penulisan Ilmiah.',
    ),
    topics: t(['Colors', 'Counting', 'Animals'], ['Mengenal Warna', 'Berhitung', 'Mengenal Hewan']),
  },
]

const Work = () => {
  const t = useT()

  return (
    <section id="work" className="section border-t border-line">
      <div className="container-page">
        <p data-reveal className="eyebrow">05</p>
        <h2 data-reveal className="text-3xl font-bold sm:text-4xl lg:text-5xl">{t('Work', 'Project')}</h2>
        <p data-reveal className="mt-3 text-lg text-muted">{t('Check out some of my recent work', 'Beberapa project yang pernah saya kerjakan')}</p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {getProjects(t).map((p) => (
            <article key={p.title} data-reveal className="group card flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-zinc-100">
                <div data-parallax className="absolute inset-x-0 -inset-y-[6%] md:-inset-y-[10%]">
                  <img
                    src={p.img}
                    alt={t(`Screenshot of ${p.title}`, `Tampilan ${p.title}`)}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="w-fit rounded-full border border-accent-line bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
                  {p.label}
                </span>
                <h3 className="mt-3 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.topics.map((topic) => (
                    <li key={topic} className="rounded-md border border-line bg-canvas px-2.5 py-1 text-sm text-body">
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
