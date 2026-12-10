// Tipe untuk Lanyard.jsx (komponen JS) agar bisa dipakai dari TypeScript.
import type { CSSProperties, FC } from 'react'

export interface LanyardProps {
  frontImage?: string
  backImage?: string
  strapImage?: string
  imageFit?: 'cover' | 'contain'
  cardColor?: string
  orientation?: 'portrait' | 'landscape'
  finish?: 'glossy' | 'matte' | 'holographic' | 'metallic'
  cornerRadius?: number
  size?: number
  anchor?: 'left' | 'center' | 'right'
  strapLength?: number
  strapColor?: string
  strapWidth?: number
  metal?: 'silver' | 'gold' | 'graphite'
  gravity?: number
  damping?: number
  elasticity?: number
  breeze?: number
  interactive?: boolean
  intro?: boolean
  className?: string
  style?: CSSProperties
}

declare const Lanyard: FC<LanyardProps>
export default Lanyard
