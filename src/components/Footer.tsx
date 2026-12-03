import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { TARGET_YEAR } from '../hooks/useCountdown'
import StringLights from './StringLights'

interface FooterProps {
   /** La guirlande du pied de page s'allume avec les autres lumières. */
   lightsOn: boolean
}

const containerVariants: Variants = {
   hidden: {},
   visible: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } },
}

const itemVariants: Variants = {
   hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
   visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1, ease: 'easeOut' },
   },
}

/** Pied de page : une guirlande, un dernier mot doux et les vœux de la saison. */
export default function Footer({ lightsOn }: FooterProps) {
   return (
      <footer className="relative overflow-hidden border-t border-white/8 px-5 pb-16 text-center sm:px-8 lg:px-12">
         {/* Guirlande accrochée au bord supérieur du pied de page */}
         <div className="mx-auto -mt-1 max-w-3xl">
            <StringLights lit={lightsOn} offset={1} />
         </div>

         {/* Halo doré discret derrière le message */}
         <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-[640px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(212,175,55,0.10),transparent_70%)] blur-2xl"
         />

         <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="relative mx-auto mt-8 max-w-3xl"
         >
            <motion.p
               variants={itemVariants}
               className="font-display text-3xl leading-snug text-ivory/90 sm:text-4xl"
            >
               Que cette fin d’année soit{' '}
               <em className="gold-text italic">douce et lumineuse</em>.
            </motion.p>
            <motion.p
               variants={itemVariants}
               className="mt-5 text-[13px] leading-relaxed text-ivory/65"
            >
               Que vos soirées soient longues, vos rires faciles et vos matins remplis de
               promesses.
            </motion.p>

            <motion.p
               variants={itemVariants}
               className="mt-9 inline-flex items-center gap-3 font-display text-xl text-gold-light/90 italic sm:text-2xl"
            >
               <Sparkles size={15} strokeWidth={1.3} aria-hidden="true" className="text-gold/70" />
               Joyeux Noël &amp; belle année {TARGET_YEAR}
               <Sparkles size={15} strokeWidth={1.3} aria-hidden="true" className="text-gold/70" />
            </motion.p>

            <motion.div variants={itemVariants}>
               <div className="mx-auto mt-10 h-px max-w-xs bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
               <p className="mt-7 text-[10px] tracking-[0.28em] text-ivory/55 uppercase">
                  Fait avec un peu de neige et beaucoup de lumière
               </p>
            </motion.div>
         </motion.div>
      </footer>
   )
}
