import { Sparkles } from 'lucide-react'
import type { CSSProperties } from 'react'

const twinklingStars = Array.from({ length: 7 }, (_, index) => ({
  id: index,
  delay: `${-index * 0.55}s`,
  duration: `${2.8 + (index % 4) * 0.7}s`,
}))

/** Pied de page : un dernier mot doux, quelques étoiles et flocons animés. */
export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 px-5 py-16 text-center sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <div aria-hidden="true" className="mb-7 flex items-center justify-center gap-6">
          {twinklingStars.map((star) => (
            <Sparkles
              key={star.id}
              size={star.id % 3 === 0 ? 18 : 13}
              strokeWidth={1.2}
              className="star text-gold-light/70"
              style={
                {
                  '--twinkle-delay': star.delay,
                  '--twinkle-duration': star.duration,
                } as CSSProperties & Record<`--${string}`, string>
              }
            />
          ))}
        </div>

        <p className="font-display text-3xl leading-snug text-ivory/90 sm:text-4xl">
          Que cette fin d’année soit{' '}
          <em className="gold-text italic">douce et lumineuse</em>.
        </p>
        <p className="mt-5 text-[13px] leading-relaxed text-ivory/45">
          Que vos soirées soient longues, vos rires faciles et vos matins remplis
          de promesses.
        </p>

        <div className="mx-auto mt-10 h-px max-w-xs bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <p className="mt-7 text-[10px] tracking-[0.28em] text-ivory/30 uppercase">
          Fait avec un peu de neige et beaucoup de lumière
        </p>
      </div>
    </footer>
  )
}
