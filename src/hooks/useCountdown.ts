import { useEffect, useState } from 'react'

/** Represente le temps restant avant le prochain 1er janvier. */
export interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

/** Année du Nouvel An vers laquelle le compte à rebours se dirige. */
export function getTargetYear(): number {
  return new Date().getFullYear() + 1
}

/** Calcule le prochain 1er janvier minuit (heure locale). */
function getNextNewYear(): Date {
  const now = new Date()
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0)
}

/** Convertit un écart en millisecondes en jours / heures / minutes / secondes. */
function computeTimeLeft(): TimeLeft {
  const difference = Math.max(0, getNextNewYear().getTime() - Date.now())
  const seconds = Math.floor(difference / 1000)

  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  }
}

/**
 * Compte à rebours mis à jour chaque seconde.
 * Le calcul est fait à l'initialisation pour éviter un affichage vide au chargement.
 */
export function useCountdown(): TimeLeft {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(computeTimeLeft)

  useEffect(() => {
    const interval = window.setInterval(() => setTimeLeft(computeTimeLeft()), 1000)
    return () => window.clearInterval(interval)
  }, [])

  return timeLeft
}
