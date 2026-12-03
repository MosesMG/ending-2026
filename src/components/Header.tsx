import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { Snowflake } from 'lucide-react'
import { useState } from 'react'

interface HeaderProps {
   lightsOn: boolean
   onToggleLights: () => void
}

const links = [
   { href: '#ambiance', label: 'Ambiance' },
   { href: '#calendrier', label: 'Calendrier' },
   { href: '#interactif', label: 'Interactif' },
   { href: '#countdown', label: 'Compte à rebours' },
]

/**
 * En-tête collé en haut de la page : transparent au départ, il se couvre d'un voile
 * vitré dès qu'on défile. Un fil doré, en bas, montre la progression dans la page.
 */
export default function Header({ lightsOn, onToggleLights }: HeaderProps) {
   const { scrollY, scrollYProgress } = useScroll()
   const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
   const [scrolled, setScrolled] = useState(false)

   useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 24))

   return (
      <header
         className={`sticky top-0 z-30 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
            scrolled ? 'border-white/8 bg-night/70 backdrop-blur-xl' : 'border-transparent'
         }`}
      >
         <div
            className={`mx-auto flex w-full max-w-7xl items-center justify-between px-5 transition-[padding] duration-500 sm:px-8 lg:px-12 ${
               scrolled ? 'py-3.5' : 'py-6'
            }`}
         >
            <a href="#top" className="group flex items-center gap-3" aria-label="Retour en haut">
               <span className="grid size-9 place-items-center rounded-full border border-gold/30 bg-gold/8 text-gold-light transition-all duration-700 group-hover:rotate-180 group-hover:bg-gold/18">
                  <Snowflake size={17} strokeWidth={1.5} />
               </span>
               <span className="font-display text-xl tracking-wide text-ivory/90">
                  Bye bye <span className="text-gold">·</span> 2026
               </span>
            </a>

            <nav className="hidden items-center gap-8 text-[12px] tracking-[0.14em] text-ivory/60 uppercase lg:flex">
               {links.map((link) => (
                  <a
                     key={link.href}
                     href={link.href}
                     className="group relative py-1 transition-colors hover:text-gold-light"
                  >
                     {link.label}
                     {/* Soulignement doré qui se déploie depuis le centre */}
                     <span className="absolute inset-x-0 -bottom-0.5 h-px scale-x-0 bg-gold-light/70 transition-transform duration-500 group-hover:scale-x-100" />
                  </a>
               ))}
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
         </div>

         {/* Fil doré de progression dans la page */}
         <motion.div
            aria-hidden="true"
            style={{ scaleX: progress }}
            className={`absolute inset-x-0 -bottom-px h-px origin-left bg-gradient-to-r from-[#b78b28] via-gold to-gold-light shadow-[0_0_8px_rgba(243,223,162,0.6)] transition-opacity duration-500 ${
               scrolled ? 'opacity-100' : 'opacity-0'
            }`}
         />
      </header>
   )
}
