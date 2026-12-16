import pi from '../assets/image/pi.svg'
import samara from '../assets/image/samara-aqiqah.webp'
import trafoindoPm from '../assets/image/trafoindo-login.webp'
import trucarbon from '../assets/image/trucarbon.webp'

// Tambah project baru di sini. Kalau sudah di-deploy, tambahkan link live.
const projects = [
  {
    img: trucarbon,
    title: 'TruCarbon',
    label: 'Magang · PT Tata Informasi Asia',
    desc: 'Platform dekarbonisasi untuk membantu perusahaan memantau emisi dan target keberlanjutan. Saya ikut mengembangkan dashboard ESG dengan React, membangun endpoint API di backend Express.js (Node.js), menambahkan fitur langganan klien di panel admin, serta membuat tampilan website profilnya responsif.',
    topics: ['React', 'Express.js', 'Node.js', 'Dashboard ESG'],
  },
  {
    img: samara,
    title: 'Samara Aqiqah',
    label: 'Website Penjualan',
    desc: 'Website penjualan hewan qurban dan aqiqah, lengkap dengan program Tabungan Kurban dan pemesanan langsung lewat WhatsApp.',
    topics: ['Layanan Aqiqah', 'Tabungan Kurban', 'Pemesanan via WhatsApp'],
  },
  {
    img: trafoindoPm,
    title: 'Project Management System',
    label: 'Magang · PT Trafoindo Prima Perkasa',
    desc: 'Aplikasi internal berbasis Laravel untuk memantau project servis trafo: progres milestone, termin pembayaran, biaya produksi, kegiatan operasional teknisi, hingga approval.',
    topics: ['Laravel', 'Milestone & Progres', 'Termin Pembayaran', 'Approval'],
  },
  {
    img: pi,
    title: 'Media Pembelajaran Anak Usia Dini',
    label: 'Penulisan Ilmiah',
    desc: 'Media pembelajaran interaktif untuk membantu anak usia dini belajar sambil bermain, dibuat sebagai Penulisan Ilmiah.',
    topics: ['Mengenal Warna', 'Berhitung', 'Mengenal Hewan'],
  },
]

const Work = () => {
  return (
    <section id="work" className="section border-t border-line">
      <div className="container-page">
        <p data-reveal className="eyebrow">05</p>
        <h2 data-reveal className="text-3xl font-bold sm:text-4xl lg:text-5xl">Work</h2>
        <p data-reveal className="mt-3 text-lg text-muted">Check out some of my recent work</p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} data-reveal className="group card flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-zinc-100">
                <div data-parallax className="absolute inset-x-0 -inset-y-[6%] md:-inset-y-[10%]">
                  <img
                    src={p.img}
                    alt={`Tampilan ${p.title}`}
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
                  {p.topics.map((t) => (
                    <li key={t} className="rounded-md border border-line bg-canvas px-2.5 py-1 text-sm text-body">
                      {t}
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
