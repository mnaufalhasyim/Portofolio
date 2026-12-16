import { useState, type FormEvent } from 'react'
import { useT } from '../i18n'
import { socials } from '../socials'

const field =
  'w-full rounded-lg border border-line bg-canvas px-4 py-3 text-ink placeholder:text-zinc-400 transition-colors focus:border-accent focus:outline-none'
const label = 'mb-2 block font-medium text-body'

// Pesan dikirim lewat FormSubmit (gratis, tanpa akun). Kiriman pertama memicu email aktivasi ke alamat ini.
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/mnaufalhasyim112@gmail.com'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const Contact = () => {
  const [status, setStatus] = useState<Status>('idle')
  const t = useT()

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
          <h2 data-reveal className="text-3xl font-bold sm:text-4xl lg:text-5xl">{t('Contact Me', 'Hubungi Saya')}</h2>
          <p className="mt-4 max-w-sm text-lg text-muted">
            {t('Have a project or an opportunity in mind? Send me a message, or email me directly at', 'Punya project atau tawaran kerja sama? Kirim pesan, atau email langsung ke')}{' '}
            <a href="mailto:mnaufalhasyim112@gmail.com" className="text-accent underline-offset-4 hover:underline">
              mnaufalhasyim112@gmail.com
            </a>
            .
          </p>
          {/* Di layar lebar ikon ini sudah ada di rel kiri (SideRails) */}
          <ul className="mt-6 flex flex-wrap gap-2.5 min-[1440px]:hidden">
            {socials.filter((s) => s.href.startsWith('http')).map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 font-medium text-ink shadow-sm transition hover:border-accent hover:bg-accent hover:text-white"
                >
                  <Icon aria-hidden size={18} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form data-reveal onSubmit={onSubmit} className="card p-6 sm:p-8">
          <input type="hidden" name="_subject" value="Pesan baru dari portofolio" />
          <input type="hidden" name="_template" value="table" />
          {/* Jebakan bot: manusia tidak melihat kolom ini, bot biasanya mengisinya */}
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={label}>{t('Name', 'Nama')}</label>
              <input type="text" name="name" id="contact-name" placeholder={t('Your name', 'Nama kamu')} autoComplete="name" required maxLength={100} className={field} />
            </div>
            <div>
              <label htmlFor="contact-email" className={label}>Email</label>
              <input type="email" name="email" id="contact-email" placeholder="you@email.com" autoComplete="email" required maxLength={150} className={field} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="contact-message" className={label}>{t('Message', 'Pesan')}</label>
              <textarea name="message" id="contact-message" rows={5} placeholder={t('Your message', 'Tulis pesanmu')} required maxLength={5000} className={`${field} resize-y`} />
            </div>
          </div>
          <button type="submit" disabled={status === 'sending'} className="btn-primary mt-6 w-full text-lg disabled:cursor-wait disabled:opacity-70">
            {status === 'sending' ? t('Sending…', 'Mengirim…') : t('Send', 'Kirim')}
          </button>

          <p aria-live="polite" className="mt-4 min-h-6 text-center">
            {status === 'sent' && <span className="font-medium text-emerald-600">{t("Message sent. Thank you, I'll get back to you soon!", 'Pesan terkirim. Terima kasih, saya akan segera membalas!')}</span>}
            {status === 'error' && (
              <span className="font-medium text-red-600">
                {t('Message failed to send. Please email me directly at', 'Pesan gagal terkirim. Silakan email langsung ke')}{' '}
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
