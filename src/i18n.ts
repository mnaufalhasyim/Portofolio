import { createContext, useContext } from 'react'

// Bahasa ditentukan oleh alamat: "/" = Inggris (bawaan), "/id/" = Indonesia.
export type Lang = 'en' | 'id'
export type T = <V>(en: V, id: V) => V

export const LangContext = createContext<Lang>('en')
export const langFromPath = (path: string): Lang => (/^\/id(\/|$)/.test(path) ? 'id' : 'en')

// Pemakaian: const t = useT(); t('English text', 'Teks Indonesia')
export const useT = (): T => {
  const lang = useContext(LangContext)
  return (en, id) => (lang === 'id' ? id : en)
}
