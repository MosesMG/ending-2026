import { Snowflake } from 'lucide-react'

interface HeaderProps {
  lightsOn: boolean
  onToggleLights: () => void
}

/** En-tête minimal : signature, navigation ancrée et raccourci des lumières. */
export default function Header({ lightsOn, onToggleLights }: HeaderProps) {
  return (
    <header className="relative z-30 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
      <a href="#top" className="group flex items-center gap-3" aria-label="Retour en haut">
        <span className="grid size-9 place-items-center rounded-full border border-gold/30 bg-gold/8 text-gold-light transition-colors duration-500 group-hover:bg-gold/18">
          <Snowflake size={17} strokeWidth={1.5} />
        </span>
        <span className="font-display text-xl tracking-wide text-ivory/90">
          Bye bye <span className="text-gold">·</span> 2026
        </span>
      </a>

      <nav className="hidden items-center gap-9 text-[13px] tracking-[0.12em] text-ivory/55 uppercase md:flex">
        <a className="transition-colors hover:text-gold-light" href="#ambiance">
          Ambiance
        </a>
        <a className="transition-colors hover:text-gold-light" href="#interactif">
          Interactif
        </a>
        <a className="transition-colors hover:text-gold-light" href="#countdown">
          Countdown
        </a>
      </nav>

      <button
        type="button"
        onClick={onToggleLights}
        aria-pressed={lightsOn}
        className="flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-[11px] tracking-[0.14em] text-ivory/70 uppercase transition-all duration-300 hover:border-gold/40 hover:text-gold-light"
      >
        <span
          className={`size-1.5 rounded-full transition-all duration-500 ${
            lightsOn
              ? 'bg-gold-light shadow-[0_0_10px_3px_rgba(243,223,162,0.7)]'
              : 'bg-ivory/25'
          }`}
        />
        <span className="hidden sm:inline">
          {lightsOn ? 'Lumières allumées' : 'Lumières éteintes'}
        </span>
        <span className="sm:hidden">Lumières</span>
      </button>
    </header>
  )
}
