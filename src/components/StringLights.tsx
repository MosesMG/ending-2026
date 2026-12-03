import { motion } from 'framer-motion'
import type { CSSProperties } from 'react'

interface StringLightsProps {
   /** Les ampoules s'allument et pulsent lorsque la valeur passe à true. */
   lit: boolean
   /**
    * Décale les couleurs et le rythme des ampoules, pour que deux guirlandes
    * superposées ne clignotent pas à l'identique.
    */
   offset?: number
}

const BULB_COUNT = 14
const BULB_COLORS = ['#f3dfa2', '#e8a0a8', '#8fd0ac', '#f7f2e7']

/** Point sur la courbe de Bézier quadratique qui sert de fil à la guirlande. */
function pointOnWire(t: number) {
   const inverse = 1 - t
   return {
      x: 2 * inverse * t * 500 + t * t * 1000,
      y: inverse * inverse * 8 + 2 * inverse * t * 96 + t * t * 8,
   }
}

/** Guirlande SVG animée : le fil se dessine, les ampoules scintillent si allumées. */
export default function StringLights({ lit, offset = 0 }: StringLightsProps) {
   return (
      <svg
         viewBox="0 0 1000 110"
         className={`h-auto w-full overflow-visible ${lit ? 'lights-on' : ''}`}
         aria-hidden="true"
      >
         {/* Le fil */}
         <motion.path
            d="M 0 8 Q 500 96 1000 8"
            fill="none"
            stroke={lit ? 'rgba(243,223,162,0.45)' : 'rgba(247,242,231,0.18)'}
            strokeWidth={1.4}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            className="transition-colors duration-700"
         />

         {Array.from({ length: BULB_COUNT }, (_, index) => {
            const t = (index + 1) / (BULB_COUNT + 1)
            const { x, y } = pointOnWire(t)
            const color = BULB_COLORS[(index + offset) % BULB_COLORS.length]

            return (
               <g
                  key={index}
                  style={
                     {
                        '--bulb-color': color,
                        '--bulb-delay': `${((index + offset) % 5) * 0.36}s`,
                        '--bulb-duration': `${2.6 + (index % 3) * 0.5}s`,
                     } as CSSProperties & Record<`--${string}`, string>
                  }
               >
                  <line x1={x} y1={y} x2={x} y2={y + 10} stroke="rgba(247,242,231,0.18)" />
                  {/* Halo diffus de l'ampoule */}
                  <circle className="bulb-halo" cx={x} cy={y + 17} r={14} fill={color} opacity={0.12} />
                  {/* Culot puis ampoule */}
                  <rect x={x - 2.2} y={y + 9} width={4.4} height={4} rx={1} fill="rgba(247,242,231,0.25)" />
                  <circle className="bulb-core" cx={x} cy={y + 17} r={5.2} fill="#6b6a68" />
               </g>
            )
         })}
      </svg>
   )
}
