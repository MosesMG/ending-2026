import { MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import AdventCalendar from './components/AdventCalendar'
import Ambiance from './components/Ambiance'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Interactive from './components/Interactive'
import Snowfall from './components/Snowfall'

/**
 * Composant racine : orchestre l'ambiance globale (fond, neige, grain)
 * et l'état partagé entre l'en-tête et la section interactive.
 */
export default function App() {
   const [lightsOn, setLightsOn] = useState(false)
   const [snowDense, setSnowDense] = useState(false)
   const denseTimer = useRef<number | null>(null)

   const toggleLights = useCallback(() => setLightsOn((value) => !value), [])

   /** Averse de neige temporaire déclenchée par le cadeau (9 secondes). */
   const triggerSnowBurst = useCallback(() => {
      setSnowDense(true)
      if (denseTimer.current !== null) window.clearTimeout(denseTimer.current)
      denseTimer.current = window.setTimeout(() => setSnowDense(false), 9000)
   }, [])

   useEffect(() => {
      return () => {
         if (denseTimer.current !== null) window.clearTimeout(denseTimer.current)
      }
   }, [])

   return (
      // Framer Motion suit la préférence système « réduire les animations ».
      <MotionConfig reducedMotion="user">
         {/* overflow-x-clip (et non hidden) : l’en-tête peut rester collé en haut au défilement */}
         <div className="relative min-h-screen overflow-x-clip bg-night text-ivory">
            {/* Fond : dégradés sombres et lueurs diffuses */}
            <div
               aria-hidden="true"
               className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(28,69,53,0.35),transparent_55%),radial-gradient(ellipse_at_85%_40%,rgba(123,30,43,0.18),transparent_50%),linear-gradient(180deg,#0b0f1a_0%,#0e1524_55%,#0b0f1a_100%)]"
            />

            {/* Lueur chaude qui envahit doucement la page quand les lumières sont allumées */}
            <div
               aria-hidden="true"
               className={`pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_110%,rgba(255,190,100,0.16),transparent_60%),radial-gradient(ellipse_at_10%_0%,rgba(212,175,55,0.10),transparent_45%),radial-gradient(ellipse_at_90%_0%,rgba(232,160,168,0.08),transparent_45%)] transition-opacity duration-[1500ms] ${
                  lightsOn ? 'opacity-100' : 'opacity-0'
               }`}
            />

            {/* Neige (arrière-plan) et grain très léger (au-dessus de la neige) */}
            <Snowfall dense={snowDense} />
            <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-10" />

            <div className="relative z-20">
               <Header lightsOn={lightsOn} onToggleLights={toggleLights} />
               <main>
                  <Hero lightsOn={lightsOn} />
                  <Ambiance />
                  <AdventCalendar />
                  <Interactive
                     lightsOn={lightsOn}
                     onToggleLights={toggleLights}
                     onSnowBurst={triggerSnowBurst}
                     snowing={snowDense}
                  />
               </main>
               <Footer lightsOn={lightsOn} />
            </div>
         </div>
      </MotionConfig>
   )
}
