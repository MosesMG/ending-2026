import { AnimatePresence, motion } from 'framer-motion'
import type { CSSProperties } from 'react'

/** Propriétés CSS personnalisées utilisées par l'animation `.snowflake`. */
type FlakeStyle = CSSProperties & Record<`--${string}`, string>

interface SnowfallProps {
   /** Une neige plus dense est déclenchée par le cadeau interactif. */
   dense?: boolean
}

interface Flake {
   id: number
   style: FlakeStyle
}

/** Générateur pseudo-aléatoire déterministe : la neige reste stable entre les rendus. */
function createRandom(seed: number): () => number {
   let value = seed
   return () => {
      value = (value * 1664525 + 1013904223) % 4294967296
      return value / 4294967296
   }
}

/** Réglages d'une série de flocons. */
interface FlakeOptions {
   seed: number
   count: number
   /** Taille minimale et amplitude, en pixels. */
   size: [number, number]
   /** Durée de chute minimale et amplitude, en secondes. */
   duration: [number, number]
   /** Opacité minimale et amplitude. */
   opacity: [number, number]
}

/** Génère une série de flocons à partir d'une graine. */
function createFlakes({ seed, count, size, duration, opacity }: FlakeOptions): Flake[] {
   const random = createRandom(seed)

   return Array.from({ length: count }, (_, index) => {
      const flakeSize = size[0] + random() * size[1]
      const fallDuration = duration[0] + random() * duration[1]
      const style: FlakeStyle = {
         left: `${random() * 100}%`,
         width: `${flakeSize}px`,
         height: `${flakeSize}px`,
         '--fall-duration': `${fallDuration}s`,
         // Délai négatif : chaque flocon démarre déjà en pleine chute.
         '--fall-delay': `${-random() * fallDuration}s`,
         '--drift': `${(random() - 0.5) * 180}px`,
         '--flake-opacity': `${(opacity[0] + random() * opacity[1]).toFixed(2)}`,
         // Position fixe utilisée seulement quand les animations sont désactivées.
         '--flake-top': `${(random() * 100).toFixed(1)}%`,
         filter: random() > 0.8 ? 'blur(1px)' : undefined,
      }

      return { id: index, style }
   })
}

// Les flocons de base ne changent jamais : l'averse s'y ajoute sans les recréer.
const baseFlakes = createFlakes({
   seed: 1225,
   count: 65,
   size: [1, 3.2],
   duration: [12, 18],
   opacity: [0.25, 0.55],
})

// Flocons de l'averse : plus gros, plus lumineux et plus rapides, pour qu'elle se voie.
const burstFlakes = createFlakes({
   seed: 2027,
   count: 100,
   size: [2, 3.5],
   duration: [6, 6],
   opacity: [0.5, 0.35],
})

/**
 * Couche de flocons en arrière-plan.
 * Les flocons sont de simples éléments CSS animés : légers et fluides, même sur mobile.
 */
export default function Snowfall({ dense = false }: SnowfallProps) {
   return (
      <>
         {/* Neige de fond, derrière le contenu */}
         <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
         >
            {baseFlakes.map((flake) => (
               <span key={flake.id} className="snowflake" style={flake.style} />
            ))}
         </div>

         {/*
           Averse : couche séparée, au premier plan (z-30), pour ne pas être cachée
           par les panneaux vitrés. Elle apparaît et disparaît en fondu.
         */}
         <AnimatePresence>
            {dense && (
               <motion.div
                  key="snow-burst"
                  aria-hidden="true"
                  className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
               >
                  {burstFlakes.map((flake) => (
                     <span key={flake.id} className="snowflake" style={flake.style} />
                  ))}
               </motion.div>
            )}
         </AnimatePresence>
      </>
   )
}
