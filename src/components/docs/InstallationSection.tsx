import React from "react";
import { CodeBlock } from "./CodeBlock";
import { Terminal } from "lucide-react";

export function InstallationSection() {
  return (
    <section id="installation" className="space-y-6 scrolled-section">
      <div className="flex items-center gap-2 mb-6 border-b pb-2">
        <Terminal className="h-6 w-6 text-primary" />
        <h2 className="text-3xl font-bold tracking-tight">Installation</h2>
      </div>
      <p className="text-lg text-muted-foreground">
        Commencez par cloner le dépôt et installer les dépendances. L&apos;architecture est prête à être utilisée.
      </p>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">1. Cloner le projet</h3>
        <p className="text-muted-foreground text-sm">Récupérez le projet depuis GitHub :</p>
        <CodeBlock code="git clone https://github.com/neon-rah/next-tailwind-shadcn-starter.git \ncd next-tailwind-shadcn-starter" language="bash" />
      </div>

      <div className="space-y-4 mt-8">
        <h3 className="text-xl font-semibold">2. Installer les dépendances</h3>
        <p className="text-muted-foreground text-sm">Le projet utilise pnpm de préférence :</p>
        <CodeBlock code="pnpm install" language="bash" />
      </div>

      <div className="space-y-4 mt-8">
        <h3 className="text-xl font-semibold">3. Lancer le serveur local</h3>
        <p className="text-muted-foreground text-sm">Démarrez le serveur de développement :</p>
        <CodeBlock code="pnpm dev" language="bash" />
        <p className="text-sm text-muted-foreground">Ouvrez <a href="http://localhost:3000" className="text-primary hover:underline" target="_blank" rel="noreferrer">http://localhost:3000</a> dans votre navigateur pour voir le résultat.</p>
      </div>
    </section>
  );
}
