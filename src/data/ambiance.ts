import { Coffee, Gift, Leaf, Sparkles, TreePine, Wine } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/** Couleurs d'accent disponibles pour une carte d'ambiance. */
export type AmbianceAccent = 'gold' | 'wine' | 'pine' | 'ivory'

export interface AmbianceItem {
   icon: LucideIcon
   title: string
   text: string
   accent: AmbianceAccent
}

/** Classes utilitaires associées à chaque accent (littérales pour Tailwind). */
export const accentStyles: Record<
   AmbianceAccent,
   { icon: string; glow: string; number: string }
> = {
   gold: {
      icon: 'text-gold-light bg-gold/12 border-gold/30',
      glow: 'from-gold/18',
      number: 'text-gold/60',
   },
   wine: {
      icon: 'text-[#e8a0a8] bg-wine/25 border-wine/50',
      glow: 'from-wine/22',
      number: 'text-[#e8a0a8]/50',
   },
   pine: {
      icon: 'text-[#8fd0ac] bg-pine/30 border-pine/60',
      glow: 'from-pine/25',
      number: 'text-[#8fd0ac]/50',
   },
   ivory: {
      icon: 'text-ivory bg-white/8 border-white/20',
      glow: 'from-white/10',
      number: 'text-ivory/40',
   },
}

/**
 * Les six petites scènes qui composent la section « Ambiance ».
 * L'ordre des accents évite deux couleurs identiques côte à côte, sur deux comme sur trois colonnes.
 */
export const ambianceItems: AmbianceItem[] = [
   {
      icon: TreePine,
      title: 'Le sapin dressé',
      text: 'Des branches qui sentent la forêt et des boules qui accrochent la lumière.',
      accent: 'pine',
   },
   {
      icon: Sparkles,
      title: 'Les lumières qui scintillent',
      text: 'Mille petites étoiles qui dansent lentement et rendent la soirée plus douce.',
      accent: 'gold',
   },
   {
      icon: Gift,
      title: 'Les cadeaux à déballer',
      text: 'Le papier qui crisse, les rubans dorés et la joie de surprendre ceux qu’on aime.',
      accent: 'wine',
   },
   {
      icon: Coffee,
      title: 'Le chocolat chaud',
      text: 'Une tasse brûlante entre les mains, la cannelle qui embaume et la buée sur la vitre.',
      accent: 'ivory',
   },
   {
      icon: Leaf,
      title: 'La couronne de houx',
      text: 'Du houx, du gui et un ruban rouge sur la porte, pour accueillir ceux qui arrivent.',
      accent: 'pine',
   },
   {
      icon: Wine,
      title: 'Le verre qui pétille',
      text: 'Une coupe de champagne, des bulles légères et un toast à tout ce qui vient.',
      accent: 'gold',
   },
]
