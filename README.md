# Starter Next.js Professionnel - Architecture Scale & Design Premium

Ce projet est un starter kit complet pour Next.js (App Router), conçu pour la performance, l'esthétique et la maintenabilité.
Il intègre les dernières technologies web (Tailwind CSS v4, OKLCH Colors) et une bibliothèque de composants robuste (shadcn/ui).

## 🚀 Stack Technique

- **Framework**: [Next.js 15+](https://nextjs.org) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) (CSS-first configuration)
- **UI Library**: [shadcn/ui](https://ui.shadcn.com) (Composants réutilisables)
- **Icônes**: [Lucide React](https://lucide.dev)
- **Gestion de Formulaires**: React Hook Form + Zod
- **Notifications**: Sonner

## 🎨 Système de Design & Thèmes

Le projet utilise une approche moderne basée sur les **CSS Variables** et l'espace colorimétrique **OKLCH** pour des couleurs vibrantes et accessibles.

### Palette de Couleurs
- **Primaire (Violet)**: Élégance et modernité.
- **Secondaire (Turquoise)**: Fraîcheur et contraste.
- **Accent (Bleu)**: Points d'intérêts visuels.

### Configuration du Thème (`globals.css`)
Le thème est entièrement configuré dans `src/app/globals.css`.
Nous utilisons des variables CSS pour définir les couleurs, ce qui permet un basculement instantané et sans flash (FOUC) entre le mode clair et sombre.

```css
:root {
  --primary-500: 60.1% 0.239 288.23; /* OKLCH Value */
  /* ... */
}
```

Pour modifier une couleur, ajustez simplement les valeurs OKLCH dans `:root` (Light) ou `.dark` (Dark).

### Mode Sombre / Clair
Le basculement de thème est géré par `next-themes`.
- Persistance via `localStorage`.
- Support de la préférence système (`prefers-color-scheme`).
- Composant `ThemeToggle` inclus.

## 📂 Structure du Projet

```
src/
├── app/
│   ├── globals.css      # Définition du thème et styles globaux
│   ├── layout.tsx       # Layout racine (ThemeProvider, Font)
│   └── page.tsx         # Page de démonstration
├── components/
│   ├── ui/              # Composants atomiques (shadcn/ui)
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
└── lib/
    └── utils.ts         # Utilitaires (cn, clsx)
```

## 🛠️ Utilisation

### Installation

```bash
pnpm install
# ou
npm install
```

### Lancement en développement

```bash
pnpm dev
# ou
npm run dev
```

Visitez [http://localhost:3000](http://localhost:3000).

### Utilisation des Composants

Tous les composants UI sont dans `src/components/ui`. Ils sont modulaires et peuvent être modifiés directement.

Exemple d'utilisation d'un bouton "Premium" :

```tsx
import { Button } from "@/components/ui/button"

export default function MyComponent() {
  return (
    <Button variant="premium" size="lg">
      Action Principale
    </Button>
  )
}
```

## 🧩 Composants Inclus

- **Button**: Variantes default, outline, ghost, premium, destructif.
- **Card**: Conteneurs avec styles glassmorphism possibles.
- **Input / Textarea / Select**: Champs de formulaire stylisés.
- **Dialog (Modal)**: Fenêtres modales accessibles.
- **DropdownMenu**: Menus déroulants.
- **Toast**: Notifications via `sonner`.
- **Skeleton**: États de chargement.
- **Badge**: Indicateurs de statut.

## 🤝 Contribution

Contributions bienvenues ! Assurez-vous de respecter les conventions de nommage et l'architecture "Atomic Design" simplifiée.

---
*Généré par Antigravity Assistant.*
