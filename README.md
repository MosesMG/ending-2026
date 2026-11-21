# La Magie de la Fin d'Année

Site single-page immersif célébrant Noël et le Nouvel An : lumières dorées, neige qui tombe, compte à rebours et petites interactions.

## Lancer le projet

```bash
npm install
npm run dev
```

Ouvrez ensuite l'URL affichée par Vite (généralement `http://localhost:5173`).

### Autres scripts

- `npm run build` — vérification TypeScript puis build de production dans `dist/`
- `npm run preview` — prévisualisation du build de production
- `npm run lint` — analyse ESLint

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (plugin Vite)
- Framer Motion (animations et transitions)
- Lucide React (icônes)
- canvas-confetti (confettis du cadeau surprise)

## Contenu de la page

1. **Hero** — titre élégant, sous-titre poétique, boutons avec effet de brillance et compte à rebours vers le prochain 1er janvier.
2. **Ambiance** — quatre cartes vitrées (sapin, lumières, cadeaux, champagne) avec entrée animée au défilement.
3. **Interactif** — guirlande SVG qui s'allume, cadeau qui déclenche confettis et averse de neige temporaire. L'état des lumières est partagé avec l'en-tête.
4. **Footer** — message de fin et étoiles scintillantes.

## Structure

```
src/
├── components/
│   ├── Ambiance.tsx       # Cartes d'ambiance
│   ├── Countdown.tsx      # Compte à rebours animé
│   ├── Footer.tsx         # Pied de page
│   ├── Header.tsx         # Navigation et interrupteur de lumières
│   ├── Hero.tsx           # Section d'accueil
│   ├── Interactive.tsx    # Guirlande et cadeau surprise
│   ├── Snowfall.tsx       # Flocons animés en arrière-plan
│   └── StringLights.tsx   # Guirlande SVG
├── data/ambiance.ts       # Contenu et accents des cartes
├── hooks/useCountdown.ts  # Logique du compte à rebours
├── App.tsx                # Composition globale et état partagé
├── index.css              # Thème Tailwind, effets et animations
└── main.tsx               # Point d'entrée
```

Le site est responsive et respecte la préférence système `prefers-reduced-motion`.
