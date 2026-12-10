/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      // Ganti warna di sini saja. Palet: ui-ux-pro-max "Portfolio/Personal" (monokrom + aksen biru).
      // Kontras teks ke `canvas` & `surface` sudah dicek ≥ 4.5:1.
      colors: {
        canvas: '#FAFAFA',   // latar halaman
        surface: '#FFFFFF',  // kartu
        line: '#E4E4E7',     // garis & border
        ink: '#18181B',      // judul
        body: '#3F3F46',     // teks utama
        muted: '#52525B',    // teks sekunder
        subtle: '#71717A',   // tanggal, keterangan kecil
        accent: {
          DEFAULT: '#2563EB', // biru (teks, ikon, tombol)
          strong: '#1D4ED8',  // hover tombol
          soft: '#EFF6FF',    // latar badge
          line: '#BFDBFE',    // border badge
        },
      },
    },
  },
  plugins: [],
}
