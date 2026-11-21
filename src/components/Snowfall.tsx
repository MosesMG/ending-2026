import { useMemo } from 'react'
import type { CSSProperties } from 'react'

/** Propriétés CSS personnalisées utilisées par l'animation `.snowflake`. */
type FlakeStyle = CSSProperties & Record<`--${string}`, string>

interface SnowfallProps {
  /** Une neige plus dense est déclenchée par le cadeau interactif. */
  dense?: boolean
}

/** Générateur pseudo-aléatoire déterministe : la neige reste stable entre les rendus. */
function createRandom(seed: number): () => number {
  let value = seed
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296
    return value / 4294967296
  }
}

/**
 * Couche de flocons en arrière-plan.
 * Les flocons sont de simples éléments CSS animés : légers et fluides, même sur mobile.
 */
export default function Snowfall({ dense = false }: SnowfallProps) {
  const flakes = useMemo(() => {
    const random = createRandom(dense ? 2027 : 1225)
    const count = dense ? 150 : 65

    return Array.from({ length: count }, (_, index) => {
      const size = 1 + random() * 3.2
      const style: FlakeStyle = {
        left: `${random() * 100}%`,
        width: `${size}px`,
        height: `${size}px`,
        '--fall-duration': `${12 + random() * 18}s`,
        '--fall-delay': `${-random() * 30}s`,
        '--drift': `${(random() - 0.5) * 180}px`,
        '--flake-opacity': `${(0.25 + random() * 0.55).toFixed(2)}`,
        filter: random() > 0.8 ? 'blur(1px)' : undefined,
      }

      return { id: index, style }
    })
  }, [dense])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {flakes.map((flake) => (
        <span key={flake.id} className="snowflake" style={flake.style} />
      ))}
    </div>
  )
}
