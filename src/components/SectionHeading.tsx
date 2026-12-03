import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Snowflake } from 'lucide-react'
import type { ReactNode } from 'react'

interface SectionHeadingProps {
   /** Petit surtitre en capitales. */
   eyebrow: string
   /** Début du titre, révélé mot par mot. */
   title: string
   /** Mot final mis en valeur en doré et en italique. */
   highlight: string
   children: ReactNode
}

const containerVariants: Variants = {
   hidden: {},
   visible: { transition: { staggerChildren: 0.07 } },
}

const fadeUp: Variants = {
   hidden: { opacity: 0, y: 18 },
   visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

/** Chaque mot sort d'un léger flou, l'un après l'autre. */
const wordVariants: Variants = {
   hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
   visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
   },
}

/** Les deux filets dorés de l'ornement se déploient depuis le flocon. */
const lineVariants: Variants = {
   hidden: { scaleX: 0, opacity: 0 },
   visible: { scaleX: 1, opacity: 1, transition: { duration: 1.1, ease: 'easeOut' } },
}

/** En-tête de section : ornement, surtitre, titre révélé mot par mot et texte. */
export default function SectionHeading({ eyebrow, title, highlight, children }: SectionHeadingProps) {
   return (
      <motion.div
         variants={containerVariants}
         initial="hidden"
         whileInView="visible"
         viewport={{ once: true, amount: 0.5 }}
         className="mx-auto mb-14 max-w-2xl text-center"
      >
         {/* Ornement : filet — flocon qui tourne lentement — filet */}
         <motion.div
            variants={fadeUp}
            aria-hidden="true"
            className="mb-5 flex items-center justify-center gap-3"
         >
            <motion.span
               variants={lineVariants}
               className="h-px w-14 origin-right bg-gradient-to-r from-transparent to-gold/60"
            />
            <motion.span
               animate={{ rotate: 360 }}
               transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
               className="text-gold-light/80"
            >
               <Snowflake size={14} strokeWidth={1.4} />
            </motion.span>
            <motion.span
               variants={lineVariants}
               className="h-px w-14 origin-left bg-gradient-to-l from-transparent to-gold/60"
            />
         </motion.div>

         <motion.p
            variants={fadeUp}
            className="mb-4 text-[10px] tracking-[0.35em] text-gold-light/70 uppercase"
         >
            {eyebrow}
         </motion.p>

         <h2 className="font-display text-4xl leading-tight text-ivory sm:text-6xl">
            {title.split(' ').map((word, index) => (
               <motion.span key={`${word}-${index}`} variants={wordVariants} className="inline-block">
                  {word}&nbsp;
               </motion.span>
            ))}
            <motion.em variants={wordVariants} className="gold-text inline-block pr-1 italic">
               {highlight}
            </motion.em>
         </h2>

         <motion.p
            variants={fadeUp}
            className="mt-5 text-sm leading-relaxed text-ivory/60 sm:text-base"
         >
            {children}
         </motion.p>
      </motion.div>
   )
}
