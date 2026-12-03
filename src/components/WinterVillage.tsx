import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { CSSProperties } from 'react'

type SvgStyle = CSSProperties & Record<`--${string}`, string>

interface VillageProps {
   /** Quand les lumières sont allumées, les fenêtres brillent et le sapin du village s'illumine. */
   lit: boolean
}

/** Ligne du sol : toutes les maisons y sont posées (coordonnées du viewBox). */
const GROUND = 214

const SILHOUETTE = '#070b14'
const SNOW = 'rgba(222,230,242,0.78)'
const BULB_COLORS = ['#f3dfa2', '#e8a0a8', '#8fd0ac', '#f7f2e7']

interface House {
   x: number
   w: number
   /** Hauteur des murs. */
   h: number
   /** Hauteur du toit. */
   roof: number
   chimney?: boolean
   /** Porte avec une petite couronne de houx. */
   wreath?: boolean
}

const houses: House[] = [
   { x: 50, w: 70, h: 50, roof: 32, chimney: true },
   { x: 140, w: 52, h: 38, roof: 24 },
   { x: 345, w: 88, h: 58, roof: 36, chimney: true, wreath: true },
   { x: 455, w: 58, h: 42, roof: 28 },
   { x: 640, w: 78, h: 54, roof: 34, chimney: true, wreath: true },
   { x: 742, w: 54, h: 36, roof: 24 },
   { x: 832, w: 98, h: 64, roof: 40, chimney: true },
   { x: 955, w: 62, h: 44, roof: 28 },
   { x: 1045, w: 84, h: 56, roof: 34, chimney: true, wreath: true },
   { x: 1250, w: 74, h: 52, roof: 32, chimney: true },
   { x: 1348, w: 66, h: 42, roof: 28 },
]

/** Petits sapins en silhouette, entre les maisons. */
const pines = [
   { x: 18, h: 46 },
   { x: 214, h: 58 },
   { x: 610, h: 40 },
   { x: 938, h: 52 },
   { x: 1150, h: 44 },
   { x: 1176, h: 62 },
   { x: 1228, h: 38 },
   { x: 1426, h: 50 },
]

/** Lampadaires dont la lueur chaude éclaire la neige. */
const lamps = [444, 814, 1136]

/** Valeur pseudo-aléatoire stable, calculée à partir d'un indice. */
function noise(index: number): number {
   const value = Math.sin(index * 12.9898) * 43758.5453
   return value - Math.floor(value)
}

/** Fenêtres d'une maison, réparties en une ou deux rangées. */
function houseWindows(house: House, houseIndex: number) {
   const top = GROUND - house.h
   const columns = Math.max(1, Math.floor((house.w - 14) / 22))
   const rows = house.h > 48 ? 2 : 1
   const gap = (house.w - columns * 9) / (columns + 1)
   const windows = []

   for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
         const id = houseIndex * 10 + row * 4 + column
         // Laisse la place de la porte au milieu de la rangée du bas.
         if (house.wreath && row === rows - 1 && columns % 2 === 1 && column === (columns - 1) / 2) {
            continue
         }
         windows.push({
            id,
            x: house.x + gap + column * (9 + gap),
            y: top + 10 + row * 20,
            // Quelques fenêtres restent éteintes, comme dans un vrai village.
            dark: noise(id) < 0.18,
         })
      }
   }
   return windows
}

/** Sapin à trois étages ; renvoie aussi les points où accrocher des ampoules. */
function pinePath(x: number, h: number) {
   const base = GROUND + 2
   const w = h * 0.42
   return [
      `M${x - w} ${base} L${x} ${base - h * 0.62} L${x + w} ${base} Z`,
      `M${x - w * 0.78} ${base - h * 0.32} L${x} ${base - h * 0.85} L${x + w * 0.78} ${base - h * 0.32} Z`,
      `M${x - w * 0.55} ${base - h * 0.58} L${x} ${base - h} L${x + w * 0.55} ${base - h * 0.58} Z`,
   ].join(' ')
}

/** Ampoules du grand sapin, disposées en guirlandes sur ses étages. */
const TREE_X = 560
const TREE_H = 128
const treeBulbs = Array.from({ length: 22 }, (_, index) => {
   // Trois rangées de guirlande, de plus en plus étroites vers le haut.
   const tiers = [
      { y: GROUND - 10, half: 46, count: 9 },
      { y: GROUND - 44, half: 34, count: 7 },
      { y: GROUND - 76, half: 22, count: 6 },
   ]
   let rest = index
   let tier = tiers[0]
   for (const candidate of tiers) {
      tier = candidate
      if (rest < candidate.count) break
      rest -= candidate.count
   }
   const t = (rest + 0.5) / tier.count
   return {
      id: index,
      x: TREE_X - tier.half + t * tier.half * 2,
      // Légère courbe, comme une guirlande qui pend.
      y: tier.y - 6 + Math.sin(t * Math.PI) * 6,
      color: BULB_COLORS[index % BULB_COLORS.length],
   }
})

/**
 * Village enneigé en silhouette, posé en bas du hero : fenêtres chaudes qui vacillent,
 * fumée des cheminées, lampadaires, lune montante et sapin du village.
 */
export default function WinterVillage({ lit }: VillageProps) {
   const reduceMotion = useReducedMotion()
   const { scrollY } = useScroll()
   // Parallaxe légère : le village descend un peu moins vite que la page.
   const y = useTransform(scrollY, [0, 700], [0, reduceMotion ? 0 : 50])

   return (
      <motion.div
         aria-hidden="true"
         style={{ y }}
         className="pointer-events-none absolute inset-x-0 bottom-0 h-[170px] sm:h-[230px] lg:h-[260px] 2xl:h-[320px]"
      >
         <motion.svg
            viewBox="0 0 1440 260"
            preserveAspectRatio="xMidYMax slice"
            className={`h-full w-full ${lit ? 'lights-on' : ''}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 0.6, ease: 'easeOut' }}
         >
            <defs>
               <radialGradient id="moon-glow">
                  <stop offset="0%" stopColor="#f7f2e7" stopOpacity="0.32" />
                  <stop offset="45%" stopColor="#f3dfa2" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#f3dfa2" stopOpacity="0" />
               </radialGradient>
               <radialGradient id="moon-face" cx="40%" cy="38%">
                  <stop offset="0%" stopColor="#fffdf6" />
                  <stop offset="70%" stopColor="#efe8d6" />
                  <stop offset="100%" stopColor="#cfc6b0" />
               </radialGradient>
               <radialGradient id="lamp-glow">
                  <stop offset="0%" stopColor="#ffcf7a" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#ffcf7a" stopOpacity="0" />
               </radialGradient>
               <linearGradient id="hills" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#152036" />
                  <stop offset="100%" stopColor="#0b0f1a" stopOpacity="0" />
               </linearGradient>
               <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1b2740" />
                  <stop offset="45%" stopColor="#111a2b" />
                  <stop offset="100%" stopColor="#0b0f1a" stopOpacity="0" />
               </linearGradient>
            </defs>

            {/* Lune qui se lève derrière les collines */}
            <circle cx="1185" cy="118" r="110" fill="url(#moon-glow)" />
            <circle cx="1185" cy="118" r="34" fill="url(#moon-face)" />
            <circle cx="1174" cy="110" r="6" fill="#d9d0ba" opacity="0.55" />
            <circle cx="1196" cy="126" r="4" fill="#d9d0ba" opacity="0.45" />
            <circle cx="1190" cy="101" r="2.5" fill="#d9d0ba" opacity="0.5" />

            {/* Collines lointaines, au liseré de neige éclairé par la lune */}
            <path
               d="M0 168 C 180 138 320 150 480 160 S 800 132 980 150 S 1300 138 1440 156 V 260 H 0 Z"
               fill="url(#hills)"
            />
            <path
               d="M0 168 C 180 138 320 150 480 160 S 800 132 980 150 S 1300 138 1440 156"
               fill="none"
               stroke="rgba(226,232,240,0.14)"
               strokeWidth="1.2"
            />

            {/* Fumée des cheminées (dessinée avant les maisons pour sortir des conduits) */}
            {houses.map((house, index) =>
               house.chimney
                  ? [0, 1, 2].map((puff) => {
                       const cx = house.x + house.w * 0.7 + 4.5
                       const cy = GROUND - house.h - house.roof * 0.62 - 16
                       const style: SvgStyle = {
                          '--smoke-duration': `${5.5 + (index % 3)}s`,
                          '--smoke-delay': `${-puff * 2 - index * 0.6}s`,
                       }
                       return (
                          <circle
                             key={`${house.x}-smoke-${puff}`}
                             className="chimney-smoke"
                             cx={cx}
                             cy={cy}
                             r="6"
                             fill="#c9d3e2"
                             style={style}
                          />
                       )
                    })
                  : null,
            )}

            {/* Petits sapins */}
            {pines.map((pine) => (
               <path key={pine.x} d={pinePath(pine.x, pine.h)} fill="#08111c" />
            ))}

            {/* Église : clocher, flèche, rosace et étoile au sommet */}
            <g>
               <rect x="250" y={GROUND - 96} width="32" height="98" fill={SILHOUETTE} />
               <path d={`M244 ${GROUND - 94} L266 ${GROUND - 166} L288 ${GROUND - 94} Z`} fill={SNOW} />
               <path d={`M248 ${GROUND - 92} L266 ${GROUND - 158} L284 ${GROUND - 92} Z`} fill={SILHOUETTE} />
               <rect x="282" y={GROUND - 48} width="58" height="50" fill={SILHOUETTE} />
               <path d={`M278 ${GROUND - 46} L311 ${GROUND - 74} L344 ${GROUND - 46} Z`} fill={SNOW} />
               <path d={`M282 ${GROUND - 44} L311 ${GROUND - 68} L340 ${GROUND - 44} Z`} fill={SILHOUETTE} />
               <circle className="village-window" cx="266" cy={GROUND - 72} r="6" />
               {[294, 310, 326].map((x, index) => (
                  <rect
                     key={x}
                     className="village-window"
                     x={x - 3}
                     y={GROUND - 34}
                     width="7"
                     height="14"
                     rx="3.5"
                     style={{ '--flicker-delay': `${-index * 1.3}s` } as SvgStyle}
                  />
               ))}
               <path
                  d={`M266 ${GROUND - 180} l2 5 l5 1 l-5 1 l-2 5 l-2 -5 l-5 -1 l5 -1 Z`}
                  fill="#f3dfa2"
                  style={{ filter: 'drop-shadow(0 0 4px rgba(243,223,162,0.9))' }}
               />
            </g>

            {/* Maisons : murs, toit enneigé, cheminée, fenêtres et portes */}
            {houses.map((house, houseIndex) => {
               const top = GROUND - house.h
               const peak = top - house.roof
               const middle = house.x + house.w / 2
               const chimneyX = house.x + house.w * 0.7

               return (
                  <g key={house.x}>
                     {house.chimney && (
                        <>
                           <rect
                              x={chimneyX}
                              y={top - house.roof * 0.62 - 12}
                              width="9"
                              height={house.roof * 0.62 + 12}
                              fill={SILHOUETTE}
                           />
                           <rect
                              x={chimneyX - 1.5}
                              y={top - house.roof * 0.62 - 14}
                              width="12"
                              height="3.5"
                              rx="1.5"
                              fill={SNOW}
                           />
                        </>
                     )}
                     <rect x={house.x} y={top} width={house.w} height={house.h + 2} fill={SILHOUETTE} />
                     {/* Toit en neige, puis toit sombre décalé : il reste un liseré blanc */}
                     <path
                        d={`M${house.x - 6} ${top + 1} L${middle} ${peak} L${house.x + house.w + 6} ${top + 1} Z`}
                        fill={SNOW}
                     />
                     <path
                        d={`M${house.x - 2} ${top + 2} L${middle} ${peak + 5} L${house.x + house.w + 2} ${top + 2} Z`}
                        fill={SILHOUETTE}
                     />

                     {houseWindows(house, houseIndex).map((pane) =>
                        pane.dark ? (
                           <rect
                              key={pane.id}
                              x={pane.x}
                              y={pane.y}
                              width="9"
                              height="11"
                              fill="#141b29"
                           />
                        ) : (
                           <rect
                              key={pane.id}
                              className="village-window"
                              x={pane.x}
                              y={pane.y}
                              width="9"
                              height="11"
                              style={
                                 {
                                    '--flicker-duration': `${5 + noise(pane.id + 3) * 5}s`,
                                    '--flicker-delay': `${-noise(pane.id + 7) * 8}s`,
                                 } as SvgStyle
                              }
                           />
                        ),
                     )}

                     {house.wreath && (
                        <>
                           <rect
                              x={middle - 6}
                              y={GROUND - 20}
                              width="12"
                              height="22"
                              rx="1.5"
                              fill="#2b1d12"
                           />
                           <circle
                              cx={middle}
                              cy={GROUND - 13}
                              r="3.6"
                              fill="none"
                              stroke="#2f7a55"
                              strokeWidth="1.8"
                           />
                           <circle cx={middle} cy={GROUND - 9.6} r="1.1" fill="#c0394d" />
                        </>
                     )}
                  </g>
               )
            })}

            {/* Grand sapin du village : ampoules allumées avec les lumières */}
            <path d={pinePath(TREE_X, TREE_H)} fill="#0b2419" />
            <rect x={TREE_X - 4} y={GROUND - 4} width="8" height="8" fill="#1d130b" />
            {treeBulbs.map((bulb) => (
               <circle
                  key={bulb.id}
                  className="village-bulb"
                  cx={bulb.x}
                  cy={bulb.y}
                  r="2.2"
                  fill={bulb.color}
                  style={
                     {
                        '--bulb-color': bulb.color,
                        '--bulb-delay': `${(bulb.id % 5) * 0.4}s`,
                        '--bulb-duration': `${2.4 + (bulb.id % 3) * 0.5}s`,
                     } as SvgStyle
                  }
               />
            ))}
            <path
               d={`M${TREE_X} ${GROUND - TREE_H - 12} l2.6 6.4 l6.6 0.6 l-5 4.4 l1.6 6.6 l-5.8 -3.6 l-5.8 3.6 l1.6 -6.6 l-5 -4.4 l6.6 -0.6 Z`}
               fill="#f3dfa2"
               style={{ filter: 'drop-shadow(0 0 6px rgba(243,223,162,0.9))' }}
            />

            {/* Lampadaires */}
            {lamps.map((x) => (
               <g key={x}>
                  <circle cx={x} cy={GROUND - 38} r="26" fill="url(#lamp-glow)" />
                  <rect x={x - 1} y={GROUND - 34} width="2" height="36" fill={SILHOUETTE} />
                  <rect x={x - 4} y={GROUND - 42} width="8" height="9" rx="1.5" fill="#ffd889" />
                  <rect x={x - 5.5} y={GROUND - 44} width="11" height="3" rx="1" fill={SILHOUETTE} />
               </g>
            ))}

            {/* Sol enneigé, qui se fond dans la section suivante */}
            <path
               d={`M0 ${GROUND} C 120 ${GROUND - 8} 260 ${GROUND + 3} 400 ${GROUND - 2} S 700 ${GROUND - 9} 860 ${GROUND - 1} S 1160 ${GROUND + 5} 1300 ${GROUND - 3} S 1420 ${GROUND - 5} 1440 ${GROUND - 1} V 260 H 0 Z`}
               fill="url(#ground)"
            />
            <path
               d={`M0 ${GROUND} C 120 ${GROUND - 8} 260 ${GROUND + 3} 400 ${GROUND - 2} S 700 ${GROUND - 9} 860 ${GROUND - 1} S 1160 ${GROUND + 5} 1300 ${GROUND - 3} S 1420 ${GROUND - 5} 1440 ${GROUND - 1}`}
               fill="none"
               stroke="rgba(226,232,240,0.28)"
               strokeWidth="1.2"
            />

            {/* Reflets qui scintillent sur la neige */}
            {Array.from({ length: 26 }, (_, index) => (
               <circle
                  key={index}
                  className="snow-glint"
                  cx={noise(index + 40) * 1440}
                  cy={GROUND + 6 + noise(index + 90) * 26}
                  r={noise(index + 15) > 0.7 ? 1.3 : 0.8}
                  fill="#ffffff"
                  style={
                     {
                        '--twinkle-duration': `${2.5 + noise(index + 5) * 3}s`,
                        '--twinkle-delay': `${-noise(index + 9) * 5}s`,
                     } as SvgStyle
                  }
               />
            ))}
         </motion.svg>
      </motion.div>
   )
}
