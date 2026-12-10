import about from '../assets/image/WhatsApp Image 2024-12-12 at 23.37.03.jpeg'

const About = () => {
  return (
    <section id="about" className="section border-t border-line">
      <div className="container-page grid items-center gap-12 md:grid-cols-[3fr_2fr]">
        <div>
          <p data-reveal className="eyebrow">02</p>
          <h2 data-reveal className="text-3xl font-bold sm:text-4xl lg:text-5xl">About Me</h2>
          <div className="mt-6 max-w-prose space-y-4 text-base leading-relaxed text-muted lg:text-lg">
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
          </div>
        </div>

        <div data-reveal className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl border border-line md:max-w-sm">
          <div data-parallax className="absolute inset-x-0 -inset-y-[6%] md:-inset-y-[10%]">
            <img
              className="h-full w-full object-cover object-[72%_center]"
              src={about}
              alt="Foto Muhammad Naufal Hasyim"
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
