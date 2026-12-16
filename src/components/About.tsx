import about from '../assets/image/muhammad-naufal-hasyim.webp'
import { useT } from '../i18n'

const About = () => {
  const t = useT()

  return (
    <section id="about" className="section border-t border-line">
      <div className="container-page grid items-center gap-12 md:grid-cols-[3fr_2fr]">
        <div>
          <p data-reveal className="eyebrow">02</p>
          <h2 data-reveal className="text-3xl font-bold sm:text-4xl lg:text-5xl">{t('About Me', 'Tentang Saya')}</h2>
          <div className="mt-6 max-w-prose space-y-4 text-base leading-relaxed text-muted lg:text-lg">
            {t(
              <>
                <p>
                  I'm <span className="text-ink">Muhammad Naufal Hasyim</span>, a Full-Stack Web Developer with a bachelor's degree in Informatics Engineering and a deep passion for web application development. I have strong JavaScript skills and hands-on experience with React.js for the front end and Express.js (Node.js) for the back end.
                </p>
                <p>
                  I use AI tools like <span className="text-ink">Claude</span> and <span className="text-ink">ChatGPT</span> as development partners, from designing features and writing and reviewing code to tracking down bugs. I still make sure I understand and test every result myself, so development moves faster without sacrificing quality.
                </p>
                <p>
                  I believe a project's success depends on solid teamwork, speed, and effective communication. With that in mind, I always aim to deliver on time, maintain quality, and keep communication clear at every stage of development.
                </p>
                <p>
                  I'm also always eager to keep learning and growing in the ever-changing world of technology.
                </p>
              </>,
              <>
                <p>
                  Saya <span className="text-ink">Muhammad Naufal Hasyim</span>, seorang Full-Stack Web Developer dengan gelar S1 Teknik Informatika dan passion yang mendalam di bidang pengembangan aplikasi web. Saya memiliki keterampilan kuat dalam JavaScript, serta berpengalaman menggunakan React.js untuk pengembangan front-end dan Express.js (Node.js) untuk back-end.
                </p>
                <p>
                  Dalam bekerja, saya memanfaatkan AI seperti <span className="text-ink">Claude</span> dan <span className="text-ink">ChatGPT</span> sebagai partner pengembangan, mulai dari merancang fitur, menulis dan me-review kode, hingga mencari penyebab bug. Setiap hasilnya tetap saya pahami dan uji sendiri, sehingga pengembangan jadi lebih cepat tanpa mengorbankan kualitas.
                </p>
                <p>
                  Keberhasilan sebuah proyek, menurut saya, sangat bergantung pada kolaborasi tim yang solid, kecepatan bekerja, dan komunikasi yang efektif. Dengan prinsip tersebut, saya selalu berusaha menyelesaikan tugas tepat waktu, menjaga kualitas kerja, serta memastikan alur komunikasi yang jelas di setiap tahap pengembangan.
                </p>
                <p>
                  Saya juga selalu bersemangat untuk terus belajar dan berkembang dalam dunia teknologi yang terus berubah.
                </p>
              </>,
            )}
          </div>
        </div>

        <div data-reveal className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl border border-line md:max-w-sm">
          <div data-parallax className="absolute inset-x-0 -inset-y-[6%] md:-inset-y-[10%]">
            <img
              className="h-full w-full object-cover object-[72%_center]"
              src={about}
              alt={t('Photo of Muhammad Naufal Hasyim', 'Foto Muhammad Naufal Hasyim')}
              loading="lazy"
              width={1080}
              height={1053}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
