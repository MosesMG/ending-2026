import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { TARGET_YEAR, useCountdown } from '../hooks/useCountdown'
import type { TimeLeft } from '../hooks/useCountdown'

const units: { key: keyof TimeLeft; label: string }[] = [
   { key: 'days', label: 'Jours' },
   { key: 'hours', label: 'Heures' },
   { key: 'minutes', label: 'Minutes' },
   { key: 'seconds', label: 'Secondes' },
]

const CONFETTI_COLORS = ['#d4af37', '#f3dfa2', '#7b1e2b', '#f7f2e7', '#1c4535']

/** Double salve de confettis tirée des deux côtés de l'écran à minuit. */
function celebrate() {
   const shared = {
      particleCount: 160,
      spread: 70,
      startVelocity: 55,
      ticks: 260,
      disableForReducedMotion: true,
      colors: CONFETTI_COLORS,
   }
   confetti({ ...shared, angle: 60, origin: { x: 0, y: 0.7 } })
   confetti({ ...shared, angle: 120, origin: { x: 1, y: 0.7 } })
}

/** Compte à rebours présenté dans un panneau vitré, sous le titre du hero. */
export default function Countdown() {
   const { timeLeft, isOver } = useCountdown()

   // Les confettis partent une fois, quand le compteur atteint zéro.
   useEffect(() => {
      if (isOver) celebrate()
   }, [isOver])

   return (
      <div
         id="countdown"
         className="glass-card snow-cap mx-auto w-full max-w-3xl rounded-2xl px-5 py-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] sm:px-10 sm:py-7"
      >
         <AnimatePresence mode="wait" initial={false}>
            {isOver ? (
               <motion.div
                  key="new-year"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="py-2 text-center"
                  role="status"
               >
                  <p className="mb-3 text-[10px] tracking-[0.35em] text-ivory/60 uppercase sm:text-[11px]">
                     Minuit a sonné
                  </p>
                  <p className="font-display text-5xl leading-tight text-ivory sm:text-7xl">
                     Bonne année <em className="gold-text italic">{TARGET_YEAR}</em>
                  </p>
               </motion.div>
            ) : (
               <motion.div key="countdown" exit={{ opacity: 0, scale: 0.96 }}>
                  <p className="mb-5 text-center text-[10px] tracking-[0.35em] text-ivory/60 uppercase sm:text-[11px]">
                     Encore un peu de patience avant{' '}
                     <span className="text-gold-light">{TARGET_YEAR}</span>
                  </p>

                  <div className="flex items-start justify-between gap-1 sm:gap-4">
                     {units.map((unit, index) => (
                        <div
                           key={unit.key}
                           className="flex flex-1 items-start justify-center gap-1 sm:gap-4"
                        >
                           <div className="min-w-0 flex-1 text-center">
                              <div className="relative h-11 overflow-hidden sm:h-16">
                                 <AnimatePresence mode="popLayout" initial={false}>
                                    <motion.span
                                       key={timeLeft[unit.key]}
                                       initial={{ opacity: 0, y: -18 }}
                                       animate={{ opacity: 1, y: 0 }}
                                       exit={{ opacity: 0, y: 18 }}
                                       transition={{ duration: 0.35, ease: 'easeOut' }}
                                       className="font-display block text-4xl leading-tight text-ivory tabular-nums sm:text-6xl"
                                    >
                                       {String(timeLeft[unit.key]).padStart(2, '0')}
                                    </motion.span>
                                 </AnimatePresence>
                              </div>
                              <span className="mt-2 block text-[10px] tracking-[0.28em] text-gold-light/70 uppercase sm:text-[11px]">
                                 {unit.label}
                              </span>
                           </div>
                           {index < units.length - 1 && (
                              <span className="mt-1 font-display text-2xl text-gold/35 sm:mt-3 sm:text-4xl">
                                 :
                              </span>
                           )}
                        </div>
                     ))}
                  </div>
               </motion.div>
            )}
         </AnimatePresence>
      </div>
   )
}
