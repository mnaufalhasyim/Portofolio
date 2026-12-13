import { useState, type FormEvent } from 'react'

const field =
  'w-full rounded-lg border border-line bg-canvas px-4 py-3 text-ink placeholder:text-zinc-400 transition-colors focus:border-accent focus:outline-none'
const label = 'mb-2 block font-medium text-body'

// Pesan dikirim lewat FormSubmit (gratis, tanpa akun). Kiriman pertama memicu email aktivasi ke alamat ini.
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/mnaufalhasyim112@gmail.com'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const Contact = () => {
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const data = await res.json()
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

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

        <form data-reveal onSubmit={onSubmit} className="card p-6 sm:p-8">
          <input type="hidden" name="_subject" value="Pesan baru dari portofolio" />
          <input type="hidden" name="_template" value="table" />
          {/* Jebakan bot: manusia tidak melihat kolom ini, bot biasanya mengisinya */}
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={label}>Name</label>
              <input type="text" name="name" id="contact-name" placeholder="Your Name" autoComplete="name" required maxLength={100} className={field} />
            </div>
            <div>
              <label htmlFor="contact-email" className={label}>Email</label>
              <input type="email" name="email" id="contact-email" placeholder="you@email.com" autoComplete="email" required maxLength={150} className={field} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="contact-message" className={label}>Message</label>
              <textarea name="message" id="contact-message" rows={5} placeholder="Your Message" required maxLength={5000} className={`${field} resize-y`} />
            </div>
          </div>
          <button type="submit" disabled={status === 'sending'} className="btn-primary mt-6 w-full text-lg disabled:cursor-wait disabled:opacity-70">
            {status === 'sending' ? 'Mengirim…' : 'Send'}
          </button>

          <p aria-live="polite" className="mt-4 min-h-6 text-center">
            {status === 'sent' && <span className="font-medium text-emerald-600">Pesan terkirim. Terima kasih, saya akan segera membalas!</span>}
            {status === 'error' && (
              <span className="font-medium text-red-600">
                Pesan gagal terkirim. Silakan email langsung ke{' '}
                <a href="mailto:mnaufalhasyim112@gmail.com" className="underline">mnaufalhasyim112@gmail.com</a>.
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  )
}

export default Contact
