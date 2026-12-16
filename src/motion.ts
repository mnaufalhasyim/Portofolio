import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Efek gerak halaman: scroll halus (Lenis), gambar parallax di dalam bingkainya,
// dan konten yang muncul pelan saat masuk layar.
// Markup cukup pakai atribut:
//   data-parallax → lapisan gambar yang lebih tinggi dari bingkainya (parent overflow-hidden)
//   data-reveal   → elemen yang fade-up sekali saat terlihat
// Kalau pengguna menyalakan "reduce motion", semua dilewati dan halaman tampil diam.
export function initMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const root = document.documentElement

  // Yang sudah terlihat saat dibuka jangan disembunyikan lagi, supaya tidak berkedip
  for (const el of document.querySelectorAll('[data-reveal]')) {
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-visible')
  }
  root.classList.add('motion')

  const lenis = new Lenis({ autoRaf: true })

  // Opsi `anchors` bawaan Lenis tidak mencegah lompatan native, jadi posisinya meleset.
  const onAnchor = (e: MouseEvent) => {
    const hash = (e.target as Element).closest?.('a[href^="#"]')?.getAttribute('href')
    const target = hash && document.getElementById(hash.slice(1))
    if (!target) return
    e.preventDefault()
    history.pushState(null, '', hash)
    lenis.scrollTo(target)
  }
  document.addEventListener('click', onAnchor)

  const layers = [...document.querySelectorAll<HTMLElement>('[data-parallax]')]
  const parallax = () => {
    const vh = window.innerHeight
    for (const el of layers) {
      const frame = el.parentElement!.getBoundingClientRect()
      if (frame.bottom < 0 || frame.top > vh) continue
      // -1 saat bingkai di bawah layar, 1 saat di atas → geser sejauh sisa lapisan di luar bingkai
      const progress = Math.max(-1, Math.min(1, (vh / 2 - (frame.top + frame.height / 2)) / ((vh + frame.height) / 2)))
      const room = (el.offsetHeight - frame.height) / 2
      el.style.transform = `translate3d(0, ${(progress * room).toFixed(1)}px, 0)`
    }
  }
  lenis.on('scroll', parallax)
  window.addEventListener('resize', parallax)
  parallax()

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('is-visible')
        io.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )
  for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
    // Saudara yang muncul bersamaan diberi jeda bertahap
    const siblings = [...el.parentElement!.children].filter((c) => c.hasAttribute('data-reveal'))
    el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 4) * 90}ms`
    io.observe(el)
  }

  // Sorotan biru yang mengikuti cursor — hanya untuk perangkat dengan mouse
  const spot = document.createElement('div')
  spot.className = 'cursor-spot'
  spot.setAttribute('aria-hidden', 'true')
  const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  let frame = 0
  const onMove = (e: PointerEvent) => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      spot.style.setProperty('--mx', `${e.clientX}px`)
      spot.style.setProperty('--my', `${e.clientY}px`)
      spot.classList.add('is-on')
    })
  }
  const onLeave = () => spot.classList.remove('is-on')
  if (hasMouse) {
    document.body.prepend(spot)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
  }

  return () => {
    cancelAnimationFrame(frame)
    spot.remove()
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    lenis.destroy()
    document.removeEventListener('click', onAnchor)
    io.disconnect()
    window.removeEventListener('resize', parallax)
    root.classList.remove('motion')
    for (const el of layers) el.style.transform = ''
  }
}
