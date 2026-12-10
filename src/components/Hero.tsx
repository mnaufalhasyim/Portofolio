import { TypeAnimation } from 'react-type-animation'
import { HiArrowRight } from 'react-icons/hi2'
import photo from '../assets/image/naufal-hero-2.jpg'

const Hero = () => {
  return (
    <section id="top" className="container-page grid items-center gap-10 pb-12 pt-10 sm:pt-16 md:grid-cols-[2fr_3fr] md:gap-16 md:pb-16">
      <div className="relative mx-auto w-56 sm:w-72 md:w-80">
        <div aria-hidden className="absolute -inset-4 rounded-full bg-primary-color opacity-25 blur-2xl" />
        <div className="relative rounded-full bg-primary-color p-1">
          <div className="relative aspect-square overflow-hidden rounded-full border-4 border-canvas">
            <div data-parallax className="absolute inset-x-0 -inset-y-[6%] md:-inset-y-[10%]">
              <img
                src={photo}
                alt="Foto Muhammad Naufal Hasyim"
                width={250}
                height={250}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <p data-reveal className="eyebrow">Full-Stack Web Developer</p>
        <h1 data-reveal className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          <span className="primary-color">I'm a</span>
          <span className="block min-h-[1.2em]">
            <TypeAnimation
              sequence={['Frontend Dev', 1000, 'Backend Dev', 1000]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </span>
        </h1>
        <p data-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-muted lg:text-xl">
          Saya Muhammad Naufal Hasyim, seorang Full-Stack Web Developer dengan keahlian di JavaScript, React.js, dan Laravel. Dengan bantuan AI seperti Claude dan ChatGPT, saya membangun solusi web scalable lebih cepat untuk mendukung kebutuhan bisnis Anda.
        </p>
        <div data-reveal className="mt-8 flex flex-wrap gap-3">
          {/* <a href="/" className="btn-ghost">Download CV</a> */}
          <a href="#contact" className="btn-primary">
            Contact <HiArrowRight aria-hidden />
          </a>
          <a href="#about" className="btn-ghost">Tentang Saya</a>
        </div>
      </div>
    </section>
  )
}

export default Hero
