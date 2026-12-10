const field =
  'w-full rounded-lg border border-line bg-canvas px-4 py-3 text-ink placeholder:text-zinc-400 transition-colors focus:border-accent focus:outline-none'
const label = 'mb-2 block font-medium text-body'

const Contact = () => {
  return (
    <section id="contact" className="section border-t border-line">
      <div className="container-page grid gap-10 md:grid-cols-[2fr_3fr]">
        <div>
          <p data-reveal className="eyebrow">06</p>
          <h2 data-reveal className="text-3xl font-bold sm:text-4xl lg:text-5xl">Contact Me</h2>
          <p className="mt-4 max-w-sm text-lg text-muted">
            Punya project atau tawaran kerja sama? Kirim pesan, atau email langsung ke{' '}
            <a href="mailto:mnaufalhasyim112@gmail.com" className="text-accent underline-offset-4 hover:underline">
              mnaufalhasyim112@gmail.com
            </a>
            .
          </p>
        </div>

        <form data-reveal action="#" method="POST" className="card p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={label}>Name</label>
              <input type="text" name="name" id="contact-name" placeholder="Your Name" autoComplete="name" className={field} />
            </div>
            <div>
              <label htmlFor="contact-email" className={label}>Email</label>
              <input type="email" name="email" id="contact-email" placeholder="you@email.com" autoComplete="email" className={field} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="contact-message" className={label}>Message</label>
              <textarea name="message" id="contact-message" rows={5} placeholder="Your Message" className={`${field} resize-y`} />
            </div>
          </div>
          <button type="submit" className="btn-primary mt-6 w-full text-lg">
            Send
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
