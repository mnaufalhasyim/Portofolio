import { lazy, Suspense, useEffect, useState } from 'react'
import { TypeAnimation } from 'react-type-animation'
import { HiArrowRight } from 'react-icons/hi2'
import cardFront from '../assets/lanyard/card-front.jpg'
import cardBack from '../assets/lanyard/card-back.jpg'
import band from '../assets/lanyard/band.jpg'
import { useT } from '../i18n'

// three.js berat (~150 KB gzip) → dimuat terpisah agar halaman tetap cepat terbuka
const Lanyard = lazy(() => import('./Lanyard'))

const Hero = () => {
  const t = useT()
  // Kartu 3D butuh browser (WebGL), jadi baru dimuat setelah teks tampil
  const [showCard, setShowCard] = useState(false)
  useEffect(() => setShowCard(true), [])

  return (
    <section id="top" className="container-page grid items-center gap-10 pb-12 pt-10 sm:pt-16 md:grid-cols-[2fr_3fr] md:gap-16 md:pb-16">
      {/* Kartu ID 3D tergantung dari atas — bisa ditarik, diklik untuk dibalik */}
      <div className="relative -mt-10 h-[420px] self-start sm:-mt-16 sm:h-[520px] md:h-[600px]">
        {/* Kanvas dibuat lebih luas dari kolomnya supaya kartu tidak terpotong saat berayun */}
        <div
          role="img"
          aria-label={t('ID card of Naufal Hasyim, Full-Stack Web Developer', 'Kartu identitas Naufal Hasyim, Full-Stack Web Developer')}
          className="absolute -bottom-24 top-0 -inset-x-5 sm:-inset-x-8 md:-inset-x-32"
        >
          {showCard && <Suspense fallback={null}>
            <Lanyard
              frontImage={cardFront}
              backImage={cardBack}
              strapImage={band}
              cardColor="#ffffff"
              finish="glossy"
              cornerRadius={0.3}
              size={0.5}
              anchor="center"
              strapLength={0.38}
              strapColor="#2563EB"
              strapWidth={0.65}
              metal="silver"
            />
          </Suspense>}
        </div>
      </div>

      <div className="relative z-10">
        <p data-reveal className="eyebrow">Full-Stack Web Developer</p>
        <h1 data-reveal className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          Muhammad Naufal Hasyim
        </h1>
        <p data-reveal className="mt-3 min-h-[1.4em] font-display text-2xl font-semibold text-ink sm:text-3xl">
          <span className="primary-color">{t("I'm a", 'Saya')}</span>{' '}
          <TypeAnimation
            sequence={['Frontend Dev', 1000, 'Backend Dev', 1000]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            preRenderFirstString
          />
        </p>
        <p data-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-muted lg:text-xl">
          {t(
            "I'm Muhammad Naufal Hasyim, a Full-Stack Web Developer skilled in JavaScript, React.js, and Express.js. With the help of AI tools like Claude and ChatGPT, I build scalable web solutions faster to support your business needs.",
            'Saya Muhammad Naufal Hasyim, seorang Full-Stack Web Developer dengan keahlian di JavaScript, React.js, dan Express.js. Dengan bantuan AI seperti Claude dan ChatGPT, saya membangun solusi web scalable lebih cepat untuk mendukung kebutuhan bisnis Anda.',
          )}
        </p>
        <div data-reveal className="mt-8 flex flex-wrap gap-3">
          {/* <a href="/" className="btn-ghost">Download CV</a> */}
          <a href="#contact" className="btn-primary">
            {t('Contact', 'Hubungi Saya')} <HiArrowRight aria-hidden />
          </a>
          <a href="#about" className="btn-ghost">{t('About Me', 'Tentang Saya')}</a>
        </div>
      </div>
    </section>
  )
}

export default Hero
