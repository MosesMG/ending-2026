import { motion, useReducedMotion, useSpring } from 'framer-motion'
import type { Variants } from 'framer-motion'
import type { PointerEvent } from 'react'
import { accentStyles, ambianceItems } from '../data/ambiance'
import type { AmbianceItem } from '../data/ambiance'
import SectionHeading from './SectionHeading'

const sectionVariants: Variants = {
   hidden: {},
   visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants: Variants = {
   hidden: { opacity: 0, y: 46, scale: 0.96 },
   visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
   },
}

/** Inclinaison maximale des cartes qui suivent le curseur, en degrés. */
const MAX_TILT = 5

/**
 * Carte d'ambiance : elle s'incline légèrement vers le curseur,
 * et un halo doré suit la souris à sa surface.
 */
function AmbianceCard({ item, index }: { item: AmbianceItem; index: number }) {
   const reduceMotion = useReducedMotion()
   const rotateX = useSpring(0, { stiffness: 140, damping: 16 })
   const rotateY = useSpring(0, { stiffness: 140, damping: 16 })
   const Icon = item.icon
   const styles = accentStyles[item.accent]

   const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
      const card = event.currentTarget
      const rect = card.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height
      card.style.setProperty('--spot-x', `${x * 100}%`)
      card.style.setProperty('--spot-y', `${y * 100}%`)
      if (!reduceMotion && event.pointerType === 'mouse') {
         rotateY.set((x - 0.5) * MAX_TILT * 2)
         rotateX.set((0.5 - y) * MAX_TILT * 2)
      }
   }

   const handlePointerLeave = () => {
      rotateX.set(0)
      rotateY.set(0)
   }

   return (
      <motion.article
         variants={cardVariants}
         onPointerMove={handlePointerMove}
         onPointerLeave={handlePointerLeave}
         style={{ rotateX, rotateY, transformPerspective: 900 }}
         className="glass-card spotlight group relative overflow-hidden rounded-2xl p-6 transition-[border-color,box-shadow] duration-500 hover:border-gold/25 hover:shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-7"
      >
         {/* Lueur colorée qui apparaît au survol */}
         <div
            aria-hidden="true"
            className={`pointer-events-none absolute -top-20 -right-20 size-44 rounded-full bg-gradient-to-br ${styles.glow} to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
         />

         <div className="relative flex items-start justify-between">
            <span
               className={`grid size-12 place-items-center rounded-xl border ${styles.icon} transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`}
            >
               <Icon size={22} strokeWidth={1.4} />
            </span>
            <span className={`font-display text-2xl ${styles.number}`}>0{index + 1}</span>
         </div>

         <h3 className="relative mt-7 font-display text-2xl leading-snug text-ivory">
            {item.title}
         </h3>
         <p className="relative mt-3 text-[13px] leading-relaxed text-ivory/65">{item.text}</p>

         {/* Filet doré qui se dessine sous la carte au survol */}
         <span
            aria-hidden="true"
            className="absolute right-7 bottom-0 left-7 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold/60 to-transparent transition-transform duration-700 group-hover:scale-x-100"
         />
      </motion.article>
   )
}

/** Deuxième section : les petites scènes qui racontent l'ambiance des fêtes. */
export default function Ambiance() {
   return (
      <section id="ambiance" className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
         <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="L’ambiance" title="Ce qui fait la" highlight="magie">
               Ce sont les petits riens qui restent : une odeur, une lueur, un geste tendre.
               Quelques instants volés à la saison.
            </SectionHeading>

            <motion.div
               variants={sectionVariants}
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true, amount: 0.15 }}
               className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
               {ambianceItems.map((item, index) => (
                  <AmbianceCard key={item.title} item={item} index={index} />
               ))}
            </motion.div>
         </div>
      </section>
   )
}
