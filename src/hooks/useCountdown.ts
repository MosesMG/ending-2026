import { useEffect, useState } from 'react'

/** Représente le temps restant avant le Nouvel An ciblé. */
export interface TimeLeft {
   days: number
   hours: number
   minutes: number
   seconds: number
}

/**
 * Année du Nouvel An célébrée par la page (« Bye bye 2026 »).
 * Elle est fixe : une fois minuit passé, le compteur reste à zéro
 * au lieu de repartir vers l'année suivante.
 */
export const TARGET_YEAR = 2027

/** 1er janvier minuit (heure locale) de l'année ciblée. */
const TARGET_TIME = new Date(TARGET_YEAR, 0, 1, 0, 0, 0, 0).getTime()

/** Convertit l'écart restant en jours / heures / minutes / secondes. */
function computeTimeLeft(): TimeLeft {
   const difference = Math.max(0, TARGET_TIME - Date.now())
   const seconds = Math.floor(difference / 1000)

   return {
      days: Math.floor(seconds / 86400),
      hours: Math.floor((seconds % 86400) / 3600),
      minutes: Math.floor((seconds % 3600) / 60),
      seconds: seconds % 60,
   }
}

/** Vrai lorsque le compte à rebours est arrivé à zéro. */
function isTimeUp(timeLeft: TimeLeft): boolean {
   return (
      timeLeft.days === 0 &&
      timeLeft.hours === 0 &&
      timeLeft.minutes === 0 &&
      timeLeft.seconds === 0
   )
}

/**
 * Compte à rebours mis à jour chaque seconde, jusqu'au 1er janvier du TARGET_YEAR.
 * Le calcul est fait à l'initialisation pour éviter un affichage vide au chargement ;
 * l'intervalle s'arrête une fois minuit atteint.
 */
export function useCountdown(): { timeLeft: TimeLeft; isOver: boolean } {
   const [timeLeft, setTimeLeft] = useState<TimeLeft>(computeTimeLeft)
   const isOver = isTimeUp(timeLeft)

   useEffect(() => {
      if (isOver) return
      const interval = window.setInterval(() => setTimeLeft(computeTimeLeft()), 1000)
      return () => window.clearInterval(interval)
   }, [isOver])

   return { timeLeft, isOver }
}
