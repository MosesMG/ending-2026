import confetti from 'canvas-confetti'
import { AnimatePresence, motion, useAnimate } from 'framer-motion'
import { Gift, Lock, Snowflake, Sparkles, Star } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { adventDays } from '../data/advent'
import type { AdventDay } from '../data/advent'
import SectionHeading from './SectionHeading'

const STORAGE_KEY = 'advent-2026-opened'

/** Couleurs des portes, en alternance : bordeaux, sapin, nuit et or bruni. */
const doorColors = [
   'from-[#8e2234] to-[#4a0f19]',
   'from-[#1f5a43] to-[#0b241a]',
   'from-[#1d2944] to-[#0d1426]',
   'from-[#6f5517] to-[#382a09]',
]

/** Petits motifs dorés gravés sur certaines portes. */
const doorMotifs = [Snowflake, Star, null]

type DoorState = 'locked' | 'closed' | 'open'

/** Ce que le panneau de droite affiche. */
type Focus = { kind: 'day'; day: number } | { kind: 'locked'; day: number } | null

/**
 * Dernier jour qu'on peut ouvrir : la date du jour en décembre,
 * tout le calendrier en janvier, rien le reste de l'année.
 */
function getUnlockedUntil(now: Date): number {
   if (now.getMonth() === 11) return Math.min(24, now.getDate())
   if (now.getMonth() === 0) return 24
   return 0
}

/** Lit les cases déjà ouvertes, gardées d'une visite à l'autre. */
function loadOpened(): number[] {
   try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      const parsed: unknown = saved ? JSON.parse(saved) : []
      return Array.isArray(parsed) ? parsed.filter((day) => typeof day === 'number') : []
   } catch {
      return []
   }
}

/** Petite gerbe d'étoiles dorées qui jaillit de la case ouverte. */
function burstFrom(element: HTMLElement, big: boolean) {
   const rect = element.getBoundingClientRect()
   confetti({
      particleCount: big ? 120 : 26,
      spread: big ? 100 : 55,
      startVelocity: big ? 32 : 16,
      gravity: 0.8,
      scalar: big ? 0.9 : 0.6,
      ticks: big ? 220 : 120,
      shapes: ['star', 'circle'],
      disableForReducedMotion: true,
      colors: ['#d4af37', '#f3dfa2', '#f7f2e7'],
      origin: {
         x: (rect.left + rect.width / 2) / window.innerWidth,
         y: (rect.top + rect.height / 2) / window.innerHeight,
      },
   })
}

interface DoorProps {
   entry: AdventDay
   state: DoorState
   isToday: boolean
   isSelected: boolean
   onActivate: (entry: AdventDay, element: HTMLElement) => void
}

/** Une case : une petite porte qui pivote sur sa charnière gauche. */
function Door({ entry, state, isToday, isSelected, onActivate }: DoorProps) {
   const [scope, animate] = useAnimate<HTMLButtonElement>()
   const [hovered, setHovered] = useState(false)
   const Icon = entry.icon
   const Motif = doorMotifs[entry.day % doorMotifs.length]
   const color = doorColors[(entry.day * 7 + Math.floor(entry.day / 4)) % doorColors.length]

   // Angle de la porte : grande ouverte, entrouverte au survol, ou fermée.
   let angle = 0
   if (state === 'open') angle = -112
   else if (hovered) angle = state === 'locked' ? -4 : -18

   const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      if (state === 'locked') {
         // La porte refuse de s'ouvrir : petit tremblement.
         animate(scope.current, { x: [0, -6, 6, -4, 4, 0] }, { duration: 0.45 })
      }
      onActivate(entry, event.currentTarget)
   }

   const label =
      state === 'locked'
         ? `Case ${entry.day}, s’ouvre le ${entry.day} décembre`
         : state === 'closed'
           ? `Ouvrir la case ${entry.day}`
           : `Case ${entry.day} : ${entry.title}`

   return (
      <button
         ref={scope}
         type="button"
         onClick={handleClick}
         onMouseEnter={() => setHovered(true)}
         onMouseLeave={() => setHovered(false)}
         onFocus={() => setHovered(true)}
         onBlur={() => setHovered(false)}
         aria-label={label}
         className={`relative block aspect-square w-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-gold-light/70 ${
            isToday && state !== 'open' ? 'advent-today' : ''
         } ${isSelected ? 'ring-1 ring-gold-light/70' : ''}`}
         style={{ perspective: '700px' }}
      >
         {/* L'intérieur de la case, révélé quand la porte s'ouvre */}
         <span className="absolute inset-0 grid place-items-center rounded-xl border border-gold/25 bg-[radial-gradient(circle_at_50%_40%,rgba(243,223,162,0.2),rgba(11,15,26,0.95)_72%)]">
            <span className="flex flex-col items-center gap-1">
               <Icon
                  size={26}
                  strokeWidth={1.3}
                  className="text-gold-light drop-shadow-[0_0_8px_rgba(243,223,162,0.55)]"
               />
               <span className="font-display text-sm text-gold-light/80">{entry.day}</span>
            </span>
         </span>

         {/* La porte, avec une face avant décorée et un revers sombre */}
         <motion.span
            className="absolute inset-0 block"
            style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
            animate={{ rotateY: angle }}
            transition={{ type: 'spring', stiffness: 70, damping: 13 }}
         >
            <span
               className={`absolute inset-0 flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${color} shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${
                  state === 'locked' ? 'saturate-[0.6]' : ''
               }`}
               style={{ backfaceVisibility: 'hidden' }}
            >
               {/* Filet intérieur, comme une moulure */}
               <span className="absolute inset-1.5 rounded-lg border border-white/8" />
               {Motif && (
                  <Motif
                     size={12}
                     strokeWidth={1.3}
                     className="absolute top-2.5 right-2.5 text-gold-light/35"
                  />
               )}
               <span
                  className={`font-display text-3xl sm:text-4xl ${
                     state === 'locked' ? 'text-ivory/40' : 'text-ivory/95'
                  }`}
               >
                  {entry.day}
               </span>
               {/* Poignée dorée */}
               <span className="absolute top-1/2 right-2 size-1.5 -translate-y-1/2 rounded-full bg-gold-light/80 shadow-[0_0_6px_rgba(243,223,162,0.7)]" />
               {state === 'locked' && (
                  <Lock size={10} strokeWidth={1.6} className="absolute bottom-2.5 text-ivory/35" />
               )}
               {isToday && state === 'closed' && (
                  <span className="absolute bottom-2 text-[8px] tracking-[0.2em] text-gold-light uppercase">
                     Aujourd’hui
                  </span>
               )}
            </span>
            <span
               className="absolute inset-0 rounded-xl border border-white/5 bg-gradient-to-l from-[#1a1410] to-[#0c0a08]"
               style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            />
         </motion.span>
      </button>
   )
}

/** Section « Calendrier de l'Avent » : une case à ouvrir chaque jour de décembre. */
export default function AdventCalendar() {
   // La date est figée au chargement : la page ne change pas de jour en pleine visite.
   const [now] = useState(() => new Date())
   const unlockedUntil = getUnlockedUntil(now)
   const today = now.getMonth() === 11 ? now.getDate() : 0
   const [opened, setOpened] = useState<number[]>(loadOpened)
   const [focus, setFocus] = useState<Focus>(() =>
      loadOpened().includes(unlockedUntil) ? { kind: 'day', day: unlockedUntil } : null,
   )

   useEffect(() => {
      try {
         window.localStorage.setItem(STORAGE_KEY, JSON.stringify(opened))
      } catch {
         // Stockage indisponible (navigation privée) : les cases restent ouvertes pour la visite.
      }
   }, [opened])

   const panelRef = useRef<HTMLDivElement>(null)
   const scrollTimer = useRef<number | null>(null)

   useEffect(() => {
      return () => {
         if (scrollTimer.current !== null) window.clearTimeout(scrollTimer.current)
      }
   }, [])

   /**
    * Sur petit écran, le message est sous la grille : on y descend en douceur,
    * une fois la porte ouverte, s'il n'est pas déjà visible.
    */
   const revealPanel = () => {
      if (scrollTimer.current !== null) window.clearTimeout(scrollTimer.current)
      scrollTimer.current = window.setTimeout(() => {
         const panel = panelRef.current
         if (!panel || window.matchMedia('(min-width: 1024px)').matches) return
         const rect = panel.getBoundingClientRect()
         if (rect.top < 0 || rect.bottom > window.innerHeight) {
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
         }
      }, 650)
   }

   const handleActivate = (entry: AdventDay, element: HTMLElement) => {
      revealPanel()
      if (entry.day > unlockedUntil) {
         setFocus({ kind: 'locked', day: entry.day })
         return
      }
      if (!opened.includes(entry.day)) {
         setOpened((days) => [...days, entry.day])
         burstFrom(element, entry.day === 24)
      }
      setFocus({ kind: 'day', day: entry.day })
   }

   const focusedEntry = focus ? adventDays[focus.day - 1] : null
   const FocusIcon = focusedEntry?.icon ?? Gift
   const daysToWait = focus ? focus.day - unlockedUntil : 0

   return (
      <section id="calendrier" className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
         <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="Décembre 2026" title="Vingt-quatre petites" highlight="attentions">
               Chaque jour de décembre, une case s’ouvre : une tradition, un parfum, un geste à
               s’offrir en attendant Noël.
            </SectionHeading>

            <motion.div
               initial={{ opacity: 0, y: 40 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.15 }}
               transition={{ duration: 0.9, ease: 'easeOut' }}
               className="grid items-start gap-6 lg:grid-cols-[1fr_320px]"
            >
               {/* Le cadre du calendrier */}
               <div className="glass-card snow-cap rounded-3xl p-4 sm:p-6">
                  <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6 sm:gap-3.5">
                     {adventDays.map((entry, index) => {
                        const state: DoorState =
                           entry.day > unlockedUntil
                              ? 'locked'
                              : opened.includes(entry.day)
                                ? 'open'
                                : 'closed'

                        return (
                           <motion.div
                              key={entry.day}
                              initial={{ opacity: 0, scale: 0.85, y: 12 }}
                              whileInView={{ opacity: 1, scale: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: 0.15 + index * 0.035, ease: 'easeOut' }}
                           >
                              <Door
                                 entry={entry}
                                 state={state}
                                 isToday={entry.day === today}
                                 isSelected={focus?.kind === 'day' && focus.day === entry.day}
                                 onActivate={handleActivate}
                              />
                           </motion.div>
                        )
                     })}
                  </div>
               </div>

               {/* Le message de la case choisie */}
               <div
                  ref={panelRef}
                  aria-live="polite"
                  className="glass-card relative flex min-h-[260px] flex-col overflow-hidden rounded-3xl p-7 lg:sticky lg:top-28"
               >
                  <div className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-gold/10 blur-3xl" />

                  <AnimatePresence mode="wait">
                     <motion.div
                        key={focus ? `${focus.kind}-${focus.day}` : 'intro'}
                        initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                        className="relative flex-1"
                     >
                        {focus?.kind === 'day' && focusedEntry ? (
                           <>
                              <span className="grid size-12 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light">
                                 <FocusIcon size={22} strokeWidth={1.4} />
                              </span>
                              <p className="mt-6 text-[10px] tracking-[0.3em] text-gold-light/75 uppercase">
                                 {focusedEntry.day} décembre
                              </p>
                              <h3 className="mt-2 font-display text-3xl leading-snug text-ivory">
                                 {focusedEntry.title}
                              </h3>
                              <p className="mt-3 text-[14px] leading-relaxed text-ivory/65">
                                 {focusedEntry.text}
                              </p>
                           </>
                        ) : focus?.kind === 'locked' ? (
                           <>
                              <span className="grid size-12 place-items-center rounded-xl border border-white/15 bg-white/5 text-ivory/70">
                                 <Lock size={20} strokeWidth={1.4} />
                              </span>
                              <p className="mt-6 text-[10px] tracking-[0.3em] text-gold-light/75 uppercase">
                                 Encore un peu de patience
                              </p>
                              <h3 className="mt-2 font-display text-3xl leading-snug text-ivory">
                                 Rendez-vous le {focus.day} décembre
                              </h3>
                              <p className="mt-3 text-[14px] leading-relaxed text-ivory/65">
                                 {daysToWait === 1
                                    ? 'Plus qu’une nuit avant de découvrir cette case.'
                                    : `Plus que ${daysToWait} nuits avant de découvrir cette case.`}
                              </p>
                           </>
                        ) : (
                           <>
                              <span className="grid size-12 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light">
                                 <Sparkles size={22} strokeWidth={1.4} />
                              </span>
                              <p className="mt-6 text-[10px] tracking-[0.3em] text-gold-light/75 uppercase">
                                 Le calendrier de l’Avent
                              </p>
                              <h3 className="mt-2 font-display text-3xl leading-snug text-ivory">
                                 {unlockedUntil > 0 ? 'Ouvrez la case du jour' : 'Il ouvre le 1er décembre'}
                              </h3>
                              <p className="mt-3 text-[14px] leading-relaxed text-ivory/65">
                                 {unlockedUntil > 0
                                    ? 'Les cases des jours passés vous attendent aussi. Les autres s’ouvriront, une à une, jusqu’au réveillon.'
                                    : 'Revenez dès les premiers jours de décembre pour ouvrir la première case.'}
                              </p>
                           </>
                        )}
                     </motion.div>
                  </AnimatePresence>

                  {/* Progression : combien de cases ouvertes sur 24 */}
                  <div className="relative mt-8">
                     <div className="mb-2 flex justify-between text-[10px] tracking-[0.2em] text-ivory/55 uppercase">
                        <span>Cases ouvertes</span>
                        <span className="text-gold-light/80">{opened.length} / 24</span>
                     </div>
                     <div className="h-1 overflow-hidden rounded-full bg-white/8">
                        <motion.div
                           className="h-full origin-left rounded-full bg-gradient-to-r from-[#b78b28] to-gold-light"
                           initial={false}
                           animate={{ scaleX: opened.length / 24 }}
                           transition={{ type: 'spring', stiffness: 60, damping: 16 }}
                        />
                     </div>
                  </div>
               </div>
            </motion.div>
         </div>
      </section>
   )
}
