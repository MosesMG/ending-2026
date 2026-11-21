import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { accentStyles, ambianceItems } from '../data/ambiance'

const sectionVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: 'easeOut' },
  },
}

/** Deuxième section : les quatre petites scènes qui racontent l'ambiance des fêtes. */
export default function Ambiance() {
  return (
    <section id="ambiance" className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <p className="mb-4 text-[10px] tracking-[0.35em] text-gold-light/70 uppercase">
            L’ambiance
          </p>
          <h2 className="font-display text-4xl leading-tight text-ivory sm:text-6xl">
            Ce qui fait la <em className="gold-text italic">magie</em>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-ivory/55 sm:text-base">
            Ce sont les petits riens qui restent : une odeur, une lueur, un geste
            tendre. Quelques instants volés à la saison.
          </p>
        </motion.div>

        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ambianceItems.map((item, index) => {
            const Icon = item.icon
            const styles = accentStyles[item.accent]

            return (
              <motion.article
                key={item.title}
                variants={cardVariants}
                className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:border-gold/25 hover:shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-7"
              >
                {/* Lueur colorée qui apparaît au survol */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-20 -right-20 size-44 rounded-full bg-gradient-to-br ${styles.glow} to-transparent blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div className="relative flex items-start justify-between">
                  <span
                    className={`grid size-12 place-items-center rounded-xl border ${styles.icon} transition-transform duration-500 group-hover:scale-110`}
                  >
                    <Icon size={22} strokeWidth={1.4} />
                  </span>
                  <span className={`font-display text-2xl ${styles.number}`}>
                    0{index + 1}
                  </span>
                </div>

                <h3 className="relative mt-7 font-display text-2xl leading-snug text-ivory">
                  {item.title}
                </h3>
                <p className="relative mt-3 text-[13px] leading-relaxed text-ivory/50">
                  {item.text}
                </p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
