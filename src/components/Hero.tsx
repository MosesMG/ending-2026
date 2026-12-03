import { ArrowDown, ChevronDown, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import type { CSSProperties } from 'react'
import Countdown from './Countdown'
import HangingOrnaments from './HangingOrnaments'
import WinterVillage from './WinterVillage'

interface HeroProps {
   /** Lumières allumées : le village du bas s'illumine aussi. */
   lightsOn: boolean
}

/** Étoiles de fond, générées de façon déterministe pour éviter tout saut au rendu. */
const stars = Array.from({ length: 30 }, (_, index) => ({
   id: index,
   left: `${(index * 37.3 + 7) % 100}%`,
   top: `${(index * 23.7 + 4) % 78}%`,
   size: index % 4 === 0 ? 3 : 2,
   delay: `${-(index * 0.43) % 6}s`,
   duration: `${3 + (index % 5) * 0.8}s`,
}))

// Variantes partagées : entrée douce et progressive des éléments du hero.
const containerVariants: Variants = {
   hidden: {},
   visible: { transition: { staggerChildren: 0.16, delayChildren: 0.15 } },
}

const itemVariants: Variants = {
   hidden: { opacity: 0, y: 26 },
   visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: 'easeOut' },
   },
}

/** Le titre se révèle mot par mot, en sortant d'un léger flou. */
const titleVariants: Variants = {
   hidden: {},
   visible: { transition: { staggerChildren: 0.11 } },
}

const wordVariants: Variants = {
   hidden: { opacity: 0, y: 44, filter: 'blur(14px)' },
   visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
   },
}

/** Étoiles filantes : chacune traverse le ciel de temps en temps, à son rythme. */
const shootingStars = [
   { top: '9%', left: '16%', duration: '13s', delay: '-4s' },
   { top: '22%', left: '58%', duration: '17s', delay: '-11s' },
   { top: '5%', left: '72%', duration: '21s', delay: '-2s' },
]

/** Première section : titre poétique, appel à l'action et compte à rebours. */
export default function Hero({ lightsOn }: HeroProps) {
   return (
      <section
         id="top"
         className="relative flex min-h-[calc(100svh-80px)] flex-col items-center justify-center px-5 pt-10 pb-36 sm:px-8 sm:pb-44 lg:px-12"
      >
         {/* Halo doré et étoiles : décor purement visuel */}
         <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/3 left-1/2 h-[520px] w-[820px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(212,175,55,0.14),rgba(123,30,43,0.06)_40%,transparent_70%)] blur-2xl"
         />
         <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {stars.map((star) => (
               <span
                  key={star.id}
                  className="star absolute rounded-full bg-gold-light"
                  style={
                     {
                        left: star.left,
                        top: star.top,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        '--twinkle-delay': star.delay,
                        '--twinkle-duration': star.duration,
                     } as CSSProperties & Record<`--${string}`, string>
                  }
               />
            ))}
            {shootingStars.map((star) => (
               <span
                  key={star.left}
                  className="shooting-star"
                  style={
                     {
                        top: star.top,
                        left: star.left,
                        '--shoot-duration': star.duration,
                        '--shoot-delay': star.delay,
                     } as CSSProperties & Record<`--${string}`, string>
                  }
               />
            ))}
         </div>

         <HangingOrnaments />
         <WinterVillage lit={lightsOn} />

         <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center"
         >
            <motion.div
               variants={itemVariants}
               className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/6 px-4 py-2 text-[10px] tracking-[0.28em] text-gold-light/80 uppercase sm:text-[11px]"
            >
               <Sparkles size={13} strokeWidth={1.5} />
               Décembre 2026
               <span aria-hidden="true" className="text-gold/50">·</span>
               La saison la plus lumineuse
            </motion.div>

            <motion.h1
               variants={titleVariants}
               className="font-display text-[clamp(3.2rem,9vw,7.4rem)] leading-[0.95] font-medium tracking-tight text-ivory"
            >
               {['La', 'magie', 'de', 'la'].map((word, index) => (
                  <motion.span key={index} variants={wordVariants} className="inline-block">
                     {word}
                     {/* Espace insécable : les mots restent séparés malgré inline-block */}
                     {index < 3 && '\u00a0'}
                  </motion.span>
               ))}
               <br />
               <motion.em variants={wordVariants} className="gold-text inline-block pr-2 italic">
                  fin d’année
               </motion.em>
            </motion.h1>

            <motion.p
               variants={itemVariants}
               className="mt-7 max-w-xl text-[15px] leading-relaxed text-ivory/60 sm:text-lg"
            >
               Quand les lumières dansent, que le silence devient doux et que chaque
               instant semble un peu plus précieux.
            </motion.p>

            <motion.div
               variants={itemVariants}
               className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:gap-5"
            >
               <a
                  href="#ambiance"
                  className="shine-button group inline-flex items-center gap-3 rounded-full border border-gold/50 bg-gradient-to-r from-[#b78b28] via-gold to-[#b78b28] px-8 py-3.5 text-[12px] font-medium tracking-[0.16em] text-night uppercase shadow-[0_0_28px_rgba(212,175,55,0.28)] transition-shadow duration-500 hover:shadow-[0_0_45px_rgba(212,175,55,0.5)]"
               >
                  Découvrir la magie
                  <ArrowDown
                     size={15}
                     className="transition-transform duration-300 group-hover:translate-y-1"
                  />
               </a>
               <a
                  href="#interactif"
                  className="rounded-full border border-white/15 px-8 py-3.5 text-[12px] tracking-[0.16em] text-ivory/70 uppercase transition-colors duration-300 hover:border-gold/40 hover:text-gold-light"
               >
                  Jouer avec la neige
               </a>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-14 w-full sm:mt-16">
               <Countdown />
            </motion.div>
         </motion.div>

         {/* Indicateur de défilement */}
         <motion.a
            href="#ambiance"
            aria-label="Descendre vers la section Ambiance"
            className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-gold-light/60 transition-colors hover:text-gold-light"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
         >
            <ChevronDown size={22} strokeWidth={1.2} />
         </motion.a>
      </section>
   )
}
