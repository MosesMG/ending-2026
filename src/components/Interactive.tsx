import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Gift, Lightbulb, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import SectionHeading from './SectionHeading'
import StringLights from './StringLights'

interface InteractiveProps {
   lightsOn: boolean
   onToggleLights: () => void
   onSnowBurst: () => void
   /** Vrai pendant l'averse de neige. */
   snowing: boolean
}

const panelVariants: Variants = {
   hidden: { opacity: 0, y: 42 },
   visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: 'easeOut' },
   },
}

/** Troisième section : deux petites interactions pour "jouer" avec la magie. */
export default function Interactive({
   lightsOn,
   onToggleLights,
   onSnowBurst,
   snowing,
}: InteractiveProps) {
   const [surprise, setSurprise] = useState(false)
   const surpriseTimer = useRef<number | null>(null)

   // Nettoyage du timer si le composant est démonté pendant l'animation.
   useEffect(() => {
      return () => {
         if (surpriseTimer.current !== null) window.clearTimeout(surpriseTimer.current)
      }
   }, [])

   /** Déclenche les confettis, une neige plus dense et le message surprise. */
   const openGift = () => {
      confetti({
         particleCount: 130,
         spread: 78,
         startVelocity: 38,
         origin: { y: 0.62 },
         scalar: 0.9,
         ticks: 220,
         disableForReducedMotion: true,
         colors: ['#d4af37', '#f3dfa2', '#7b1e2b', '#f7f2e7', '#1c4535'],
      })
      onSnowBurst()
      setSurprise(true)

      if (surpriseTimer.current !== null) window.clearTimeout(surpriseTimer.current)
      surpriseTimer.current = window.setTimeout(() => setSurprise(false), 3200)
   }

   return (
      <section id="interactif" className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
         <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="À vous de jouer" title="Faites danser la" highlight="magie">
               Deux gestes tout simples pour faire vibrer la saison : allumer les guirlandes,
               puis ouvrir la surprise.
            </SectionHeading>

            <motion.div
               variants={panelVariants}
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true, amount: 0.15 }}
               className="grid gap-6 lg:grid-cols-2"
            >
               {/* Panneau des guirlandes */}
               {/* Même structure que le panneau du cadeau : une scène de h-40 au centre, puis le texte */}
               <div className="glass-card relative flex flex-col items-center justify-center overflow-hidden rounded-3xl p-8 text-center sm:p-10">
                  <div className="absolute top-0 right-0 -mr-20 -mt-24 size-60 rounded-full bg-gold/10 blur-3xl" />

                  {/* Deux guirlandes superposées remplissent la scène */}
                  <div className="relative flex h-40 w-full flex-col justify-center gap-4">
                     <StringLights lit={lightsOn} />
                     <div className="mx-auto w-[82%]">
                        <StringLights lit={lightsOn} offset={2} />
                     </div>
                  </div>

                  <div className="relative mt-2">
                     <span className="mx-auto mb-4 grid size-11 place-items-center rounded-full border border-gold/25 bg-gold/8 text-gold-light">
                        <Lightbulb size={19} strokeWidth={1.4} />
                     </span>
                     <h3 className="font-display text-3xl text-ivory">
                        {lightsOn ? 'La soirée s’illumine' : 'Allumez les lumières'}
                     </h3>
                     <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-ivory/65">
                        {lightsOn
                           ? 'Les guirlandes scintillent doucement, comme un sourire dans la nuit.'
                           : 'Un clic, et les guirlandes, le village et toute la page s’éclairent d’une lueur dorée.'}
                     </p>
                     <button
                        type="button"
                        onClick={onToggleLights}
                        aria-pressed={lightsOn}
                        className="shine-button mt-6 rounded-full border border-gold/40 bg-gold/12 px-7 py-3 text-[11px] tracking-[0.16em] text-gold-light uppercase transition-all duration-300 hover:border-gold/70 hover:bg-gold/20"
                     >
                        {lightsOn ? 'Éteindre les lumières' : 'Allumer les lumières'}
                     </button>
                     {/* Réserve la place du message du cadeau, pour aligner les deux panneaux */}
                     <div aria-hidden="true" className="mt-4 h-7" />
                  </div>
               </div>

               {/* Panneau du cadeau surprise */}
               <div className="glass-card relative flex flex-col items-center justify-center overflow-hidden rounded-3xl p-8 text-center sm:p-10">
                  <div className="absolute top-0 left-0 -ml-20 -mt-24 size-60 rounded-full bg-wine/25 blur-3xl" />

                  <div className="relative flex h-40 items-end justify-center">
                     <motion.button
                        type="button"
                        onClick={openGift}
                        aria-label="Ouvrir le cadeau surprise"
                        whileHover={{ y: -8, rotate: -3 }}
                        whileTap={{ scale: 0.94 }}
                        className="relative cursor-pointer"
                     >
                        {/* Cadeau dessiné en CSS */}
                        <div className="relative h-28 w-32">
                           <div className="absolute bottom-0 h-20 w-32 rounded-md bg-gradient-to-br from-[#a12a3a] via-wine to-[#490f19] shadow-[0_18px_40px_rgba(0,0,0,0.45)]" />
                           <div className="absolute -left-1 bottom-20 h-5 w-36 rounded bg-gradient-to-r from-[#5d1220] via-[#a12a3a] to-[#5d1220]" />
                           <div className="absolute bottom-0 left-[54px] h-20 w-5 bg-gradient-to-r from-[#a9802a] via-gold-light to-[#a9802a]" />
                           <div className="absolute -left-1 bottom-[58px] flex h-5 w-36 items-center justify-center bg-gradient-to-r from-[#a9802a] via-gold-light to-[#a9802a]/80" />
                           <div className="absolute bottom-[72px] left-1/2 -translate-x-1/2">
                              <div className="absolute -left-6 h-7 w-8 -rotate-25 rounded-[60%_40%_55%_45%] border-2 border-gold bg-gold/30" />
                              <div className="absolute left-1 h-7 w-8 rotate-25 rounded-[40%_60%_45%_55%] border-2 border-gold bg-gold/30" />
                              <div className="absolute -left-1.5 h-3 w-3 rounded-full bg-gold-light shadow-[0_0_12px_rgba(243,223,162,0.8)]" />
                           </div>
                        </div>
                     </motion.button>
                  </div>

                  <span className="relative mt-2 grid size-11 place-items-center rounded-full border border-wine/50 bg-wine/20 text-[#e8a0a8]">
                     <Gift size={19} strokeWidth={1.4} />
                  </span>
                  <h3 className="relative mt-4 font-display text-3xl text-ivory">
                     Ouvrez la surprise
                  </h3>
                  <p className="relative mt-3 max-w-sm text-[13px] leading-relaxed text-ivory/65">
                     Un peu de confettis dorés et une averse de neige rien que pour vous.
                  </p>
                  <button
                     type="button"
                     onClick={onSnowBurst}
                     className="shine-button relative mt-6 rounded-full border border-white/15 bg-white/6 px-7 py-3 text-[11px] tracking-[0.16em] text-ivory/80 uppercase transition-all duration-300 hover:border-gold/40 hover:text-gold-light"
                  >
                     {snowing ? 'Il neige…' : 'Faire tomber la neige'}
                  </button>

                  {/*
                    Message éphémère après l'ouverture du cadeau.
                    La zone live reste toujours présente ; le texte n'y est inséré qu'à
                    l'ouverture, pour que les lecteurs d'écran l'annoncent.
                  */}
                  <div className="relative mt-4 h-7" aria-live="polite">
                     <AnimatePresence>
                        {surprise && (
                           <motion.p
                              key="surprise"
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 8 }}
                              className="flex items-center justify-center gap-2 font-display text-xl italic text-gold-light"
                           >
                              <Sparkles size={15} strokeWidth={1.4} aria-hidden="true" />
                              Joyeuses fêtes à vous !
                           </motion.p>
                        )}
                     </AnimatePresence>
                  </div>
               </div>
            </motion.div>
         </div>
      </section>
   )
}
