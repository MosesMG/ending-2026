import {
   Bell,
   BookOpen,
   Candy,
   CandyCane,
   Citrus,
   Coffee,
   Cookie,
   Flame,
   Heart,
   House,
   Leaf,
   Lightbulb,
   Mail,
   Moon,
   MountainSnow,
   Music,
   Ribbon,
   Snowflake,
   Sparkles,
   Star,
   Store,
   TreePine,
   UtensilsCrossed,
   Wine,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/** Une case du calendrier de l'Avent. */
export interface AdventDay {
   day: number
   icon: LucideIcon
   title: string
   text: string
}

/** Vingt-quatre petites attentions, une par jour jusqu'au réveillon. */
export const adventDays: AdventDay[] = [
   {
      day: 1,
      icon: Snowflake,
      title: 'Le premier flocon',
      text: 'Ouvrir la fenêtre et guetter le premier flocon, comme on attend une lettre.',
   },
   {
      day: 2,
      icon: Cookie,
      title: 'Les biscuits à la cannelle',
      text: 'La pâte qu’on étale, les emporte-pièces en étoile et la maison qui sent bon.',
   },
   {
      day: 3,
      icon: Coffee,
      title: 'Le chocolat chaud',
      text: 'Une tasse brûlante entre les mains, et la buée qui dessine sur la vitre.',
   },
   {
      day: 4,
      icon: Flame,
      title: 'Une bougie à la fenêtre',
      text: 'Une petite flamme posée sur le rebord, pour ceux qui rentrent tard.',
   },
   {
      day: 5,
      icon: Mail,
      title: 'La lettre au Père Noël',
      text: 'Une liste écrite avec application, glissée dans une enveloppe pleine d’espoir.',
   },
   {
      day: 6,
      icon: Candy,
      title: 'La Saint-Nicolas',
      text: 'Le pain d’épices, les clémentines et les souliers posés devant la porte.',
   },
   {
      day: 7,
      icon: TreePine,
      title: 'Le choix du sapin',
      text: 'Faire le tour des sapins, hésiter longtemps, et tomber sous le charme du plus touffu.',
   },
   {
      day: 8,
      icon: Sparkles,
      title: 'La fête des Lumières',
      text: 'Des lumignons alignés sur les fenêtres, comme à Lyon chaque 8 décembre.',
   },
   {
      day: 9,
      icon: BookOpen,
      title: 'Un plaid et un livre',
      text: 'Un conte d’hiver lu sous une couverture, pendant que la nuit tombe à seize heures.',
   },
   {
      day: 10,
      icon: Music,
      title: 'Les chants de Noël',
      text: 'Une vieille mélodie qu’on fredonne sans s’en rendre compte, toute la journée.',
   },
   {
      day: 11,
      icon: Store,
      title: 'Le marché de Noël',
      text: 'Les chalets en bois, l’odeur des marrons grillés et les mains gantées.',
   },
   {
      day: 12,
      icon: Lightbulb,
      title: 'Les guirlandes',
      text: 'Démêler les fils, trouver l’ampoule capricieuse, puis tout allumer d’un coup.',
   },
   {
      day: 13,
      icon: Star,
      title: 'La Sainte-Lucie',
      text: 'Une couronne de bougies pour éclairer le cœur de l’hiver, à la mode suédoise.',
   },
   {
      day: 14,
      icon: MountainSnow,
      title: 'Une promenade dans le froid',
      text: 'Le nez rougi, le souffle en nuage et la neige qui crisse sous les pas.',
   },
   {
      day: 15,
      icon: Ribbon,
      title: 'Les paquets à emballer',
      text: 'Le papier qu’on plie avec soin, les rubans frisés au ciseau et les étiquettes.',
   },
   {
      day: 16,
      icon: Heart,
      title: 'Une carte à écrire',
      text: 'Quelques mots à la main pour quelqu’un qu’on aime et qu’on ne voit pas assez.',
   },
   {
      day: 17,
      icon: Wine,
      title: 'Le vin chaud',
      text: 'Des épices, une écorce d’orange et une casserole qui frémit doucement.',
   },
   {
      day: 18,
      icon: Citrus,
      title: 'Les clémentines',
      text: 'Une corbeille sur la table et le parfum des écorces au bout des doigts.',
   },
   {
      day: 19,
      icon: Leaf,
      title: 'La couronne de houx',
      text: 'Du houx, du gui et un ruban rouge accrochés à la porte d’entrée.',
   },
   {
      day: 20,
      icon: CandyCane,
      title: 'Les sucres d’orge',
      text: 'Rouges et blancs, suspendus aux branches, à croquer en cachette.',
   },
   {
      day: 21,
      icon: Moon,
      title: 'Le solstice d’hiver',
      text: 'La nuit la plus longue de l’année : on allume tout, et la lumière revient.',
   },
   {
      day: 22,
      icon: House,
      title: 'Les retrouvailles',
      text: 'Les valises dans l’entrée, les rires dans l’escalier et la maison qui se remplit.',
   },
   {
      day: 23,
      icon: UtensilsCrossed,
      title: 'La table dressée',
      text: 'La nappe des grands jours, les bougies et la vaisselle qu’on ne sort qu’une fois l’an.',
   },
   {
      day: 24,
      icon: Bell,
      title: 'Le réveillon',
      text: 'Ce soir, on veille ensemble. Les cloches sonnent minuit : joyeux Noël.',
   },
]

