# Next.js Starter Professional - Tailwind v4 & shadcn/ui

Ce projet est un starter kit complet, professionnel et prêt pour la production, utilisant les dernières technologies frontend.

## 🚀 Technologies

- **Framework** : [Next.js 15+ (App Router)](https://nextjs.org)
- **Styles** : [Tailwind CSS v4](https://tailwindcss.com) (Configuration pure CSS)
- **UI Kit** : [shadcn/ui](https://ui.shadcn.com) (Compatible)
- **Icônes** : [Lucide React](https://lucide.dev)
- **Validation** : Zod & React Hook Form
- **Thème** : `next-themes` (Light/Dark mode)

## 🎨 Architecture & Design

### Structure du Projet

```
src/
├── app/                  # Pages et Layouts (App Router)
├── components/
│   ├── ui/               # Composants shadcn atomiques (Button, Card, etc.)
│   └── common/           # Composants composés ou widgets (ThemeToggle, etc.)
├── hooks/                # Hooks personnalisés
├── lib/                  # Utilitaires (cn, api helpers)
├── providers/            # Providers React (Theme, Auth, etc.)
└── styles/
    └── globals.css       # Configuration Tailwind v4 et Thèmes CSS Variables
```

### Thème & Couleurs

Le thème est géré entièrement via **CSS Variables** dans `globals.css`, sans fichier de configuration JavaScript complexe pour les couleurs.

- **Primary** : Violet vibrant (Lumière) / Violet clair (Sombre)
- **Secondary** : Turquoise/Bleu
- **Modes** : Support natif du mode Clair/Sombre et Préférence Système via `prefers-color-scheme`.

Pour changer les couleurs, modifiez simplement les valeurs HSL dans `src/app/globals.css` :

```css
:root {
  /* ... */
  --primary: 262 83% 58%; /* Modifier ici */
}
```

### Animations

Des animations natives CSS sont configurées via `@theme` dans `globals.css` :
- `animate-fade-in`
- `animate-slide-in`
- `animate-scale-in`

## 🛠 Installation & Démarrage

1. **Installer les dépendances**
   ```bash
   pnpm install
   # ou
   npm install
   ```

2. **Lancer le serveur de développement**
   ```bash
   pnpm dev
   ```

3. **Build pour la production**
   ```bash
   pnpm build
   pnpm start
   ```

## 📦 Composants Inclus

Le starter inclut une sélection de composants essentiels de `shadcn/ui` pré-configurés :

- **Basiques** : Button, Badge, Skeleton, Separator
- **Formulaires** : Input, Textarea, Select, Label, Form (Zod)
- **Feedback** : Alert, Toast (Sonner)
- **Overlay** : Dialog (Modal), Popover, DropdownMenu
- **Layout** : Card

## 📝 Bonnes Pratiques

- **Séparation** : Utilisez `components/ui` uniquement pour les composants de base. Créez vos composants métier dans un dossier séparé.
- **Accessibilité** : Tous les composants respectent les standards WAI-ARIA (via Radix UI).
- **Performance** : Utilisation de composants Server Components par défaut quand c'est possible.

---

*Développé avec ❤️ pour des interfaces modernes et performantes.*
