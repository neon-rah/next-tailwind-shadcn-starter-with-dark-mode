import React from "react";
import { Palette } from "lucide-react";
import { CodeBlock } from "./CodeBlock";

export function ColorsSection() {
  const codeGradient = `<!-- Utilisation des dégradés avec les bonnes pratiques -->
<div className="gradient-primary text-white p-4 rounded">Dégradé Primaire</div>
<div className="gradient-success text-white p-4 rounded">Dégradé Success</div>`;

  const codeToast = `import { toast } from "sonner";

// Appel direct pour une notification de succès
toast.success("Action réussie !");

// Appel pour une information
toast.info("Mise à jour disponible");`;

  return (
    <section id="colors" className="space-y-6 mt-16 pb-8 border-b">
      <div className="flex items-center gap-2 mb-6 border-b pb-2">
        <Palette className="h-6 w-6 text-secondary-500" />
        <h2 className="text-3xl font-bold tracking-tight">Le système de couleurs</h2>
      </div>

      <p className="text-lg text-muted-foreground mb-4">
        Ce template se base sur TailwindCSS v4 utilisant des couleurs <code className="bg-muted px-1 py-0.5 rounded text-sm">oklch</code>. 
        Toutes les couleurs principales ont été calibrées sur une palette complète de <code>50</code> à <code>950</code>.
      </p>

      <div className="space-y-6">
        <h3 className="text-xl font-semibold">1. Variables de base</h3>
        <p className="text-muted-foreground text-sm">
          Chaque couleur possède un nom sémantique qu&apos;il est possible d&apos;utiliser via de simples classes tailwind (<code>bg-*</code>, <code>text-*</code>, <code>border-*</code>).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
          <div className="space-y-2">
            <div className="bg-primary text-primary-foreground p-6 rounded-lg shadow-lg flex items-center justify-center font-bold text-lg">
              Couleur Primaire
            </div>
            <CodeBlock code={'<div className="bg-primary text-primary-foreground">\n  Couleur Primaire\n</div>'} language="tsx" />
          </div>
          <div className="space-y-2">
            <div className="bg-secondary text-secondary-foreground p-6 rounded-lg shadow-lg flex items-center justify-center font-bold text-lg">
              Couleur Secondaire
            </div>
            <CodeBlock code={'<div className="bg-secondary text-secondary-foreground">\n  Couleur Secondaire\n</div>'} language="tsx" />
          </div>
          <div className="space-y-2">
             <div className="bg-success text-success-foreground p-6 rounded-lg shadow-lg flex items-center justify-center font-bold text-lg">
              Succès
            </div>
            <CodeBlock code={'<div className="bg-success text-success-foreground">\n  Succès\n</div>'} language="tsx" />
          </div>
          <div className="space-y-2">
            <div className="bg-warning text-warning-foreground border border-warning-200 p-6 rounded-lg shadow-lg flex items-center justify-center font-bold text-lg">
              Avertissement
            </div>
            <CodeBlock code={'<div className="bg-warning text-warning-foreground">\n  Avertissement\n</div>'} language="tsx" />
          </div>
          <div className="space-y-2">
            <div className="bg-error text-error-foreground p-6 rounded-lg shadow-lg flex items-center justify-center font-bold text-lg">
              Erreur
            </div>
            <CodeBlock code={'<div className="bg-error text-error-foreground">\n  Erreur\n</div>'} language="tsx" />
          </div>
          <div className="space-y-2">
            <div className="bg-info text-info-foreground p-6 rounded-lg shadow-lg flex items-center justify-center font-bold text-lg">
              Information
            </div>
            <CodeBlock code={'<div className="bg-info text-info-foreground">\n  Information\n</div>'} language="tsx" />
          </div>
        </div>
      </div>

      <div className="space-y-6 mt-10">
        <h3 className="text-xl font-semibold">2. Utilitaires de Dégradés</h3>
        <p className="text-muted-foreground text-sm">
          Il existe des utilitaires pratiques <code>gradient-primary</code>, <code>gradient-success</code>, etc. dans le fichier globals.css. Voici le rendu :
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="gradient-primary text-white p-4 rounded-lg flex-1 text-center font-medium shadow-primary/20 shadow-lg">Dégradé Primaire</div>
          <div className="gradient-success text-white p-4 rounded-lg flex-1 text-center font-medium shadow-success/20 shadow-lg">Dégradé Success</div>
        </div>
        <CodeBlock code={codeGradient} language="tsx" />
      </div>

      <div className="space-y-6 mt-10">
        <h3 className="text-xl font-semibold">3. Toasts Colors (Sonner)</h3>
        <p className="text-muted-foreground text-sm">
          Les toasts s&apos;adaptent dynamiquement en fonction du type de message :
        </p>
        <CodeBlock code={codeToast} language="tsx" />
      </div>
    </section>
  );
}
