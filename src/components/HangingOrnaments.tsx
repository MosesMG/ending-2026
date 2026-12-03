import { motion } from 'framer-motion'
import { Snowflake, Star } from 'lucide-react'
import type { CSSProperties } from 'react'

type OrnamentStyle = CSSProperties & Record<`--${string}`, string>

/** Teintes des boules : reflet, couleur principale, ombre et lueur. */
const palettes = {
   gold: { light: '#f6e7b4', mid: '#d4af37', dark: '#5e4510', glow: 'rgb(212 175 55 / 35%)' },
   wine: { light: '#e6788a', mid: '#8e2234', dark: '#2a070d', glow: 'rgb(161 42 58 / 35%)' },
   pine: { light: '#7cc9a0', mid: '#1f5a43', dark: '#06150e', glow: 'rgb(60 140 100 / 30%)' },
   ivory: { light: '#ffffff', mid: '#cfd6e0', dark: '#3c4658', glow: 'rgb(220 228 240 / 25%)' },
}

interface Ornament {
   /** Position horizontale, en pourcentage de la largeur. */
   left: string
   /** Longueur du fil, en pixels. */
   thread: number
   /** Diamètre de la boule, en pixels. */
   size: number
   kind: keyof typeof palettes | 'star' | 'snowflake'
   /** Visible seulement à partir de l'écran moyen, pour ne pas gêner le titre sur mobile. */
   desktopOnly?: boolean
}

const ornaments: Ornament[] = [
   { left: '3%', thread: 70, size: 34, kind: 'wine' },
   { left: '8.5%', thread: 150, size: 26, kind: 'gold', desktopOnly: true },
   { left: '13%', thread: 40, size: 22, kind: 'star', desktopOnly: true },
   { left: '17.5%', thread: 105, size: 20, kind: 'pine', desktopOnly: true },
   { left: '82%', thread: 60, size: 22, kind: 'snowflake', desktopOnly: true },
   { left: '87%', thread: 125, size: 30, kind: 'pine', desktopOnly: true },
   { left: '92%', thread: 35, size: 22, kind: 'ivory', desktopOnly: true },
   { left: '96.5%', thread: 90, size: 32, kind: 'gold' },
]

/** Contenu d'une décoration : boule dégradée, étoile ou flocon doré. */
function OrnamentShape({ kind, size }: Pick<Ornament, 'kind' | 'size'>) {
   if (kind === 'star' || kind === 'snowflake') {
      const Icon = kind === 'star' ? Star : Snowflake
      return (
         <Icon
            size={size + 6}
            strokeWidth={1.3}
            className="-mt-1 text-gold-light drop-shadow-[0_0_10px_rgba(243,223,162,0.6)]"
            fill={kind === 'star' ? 'rgba(212,175,55,0.35)' : 'none'}
         />
      )
   }

   const palette = palettes[kind]
   const style: OrnamentStyle = {
      width: `${size}px`,
      height: `${size}px`,
      '--ball-light': palette.light,
      '--ball-mid': palette.mid,
      '--ball-dark': palette.dark,
      '--ball-glow': palette.glow,
   }

   return (
      <>
         {/* Attache dorée */}
         <span className="block h-1.5 w-2.5 rounded-t-[2px] bg-gradient-to-r from-[#8a6a1c] via-gold-light to-[#8a6a1c]" />
         <span className="ornament-ball block rounded-full" style={style} />
      </>
   )
}

/**
 * Décorations suspendues en haut du hero.
 * Elles descendent à l'arrivée sur la page, puis se balancent doucement.
 */
export default function HangingOrnaments() {
   return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-64">
         {ornaments.map((ornament, index) => {
            const style: OrnamentStyle = {
               '--swing-duration': `${4.5 + (index % 3) * 1.1}s`,
               '--swing-delay': `${-index * 0.7}s`,
               '--swing-angle': `${2.5 + (index % 4) * 0.8}deg`,
            }

            return (
               <motion.div
                  key={ornament.left}
                  className={`absolute top-0 -translate-x-1/2 ${ornament.desktopOnly ? 'hidden md:block' : ''}`}
                  style={{ left: ornament.left }}
                  initial={{ y: -260, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                     type: 'spring',
                     stiffness: 60,
                     damping: 11,
                     delay: 0.4 + index * 0.12,
                  }}
               >
                  <div className="ornament flex flex-col items-center" style={style}>
                     <span
                        className="block w-px bg-gradient-to-b from-gold/0 via-gold/40 to-gold/70"
                        style={{ height: `${ornament.thread}px` }}
                     />
                     <OrnamentShape kind={ornament.kind} size={ornament.size} />
                  </div>
               </motion.div>
            )
         })}
      </div>
   )
}
