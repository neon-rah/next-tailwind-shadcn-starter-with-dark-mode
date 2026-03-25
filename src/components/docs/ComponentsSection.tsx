import React from "react";
import { Layout } from "lucide-react";
import { CodeBlock } from "./CodeBlock";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export function ComponentsSection() {
  const codeButton = `import { Button } from "@/components/ui/button"

export function ButtonDemo() {
  return (
    <div className="flex gap-4">
      <Button variant="default">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  )
}`;

  const codeCard = `import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function CardDemo() {
  return (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Nouveau Projet</CardTitle>
        <CardDescription>Déployez votre nouveau projet en un clic.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Main content goes here.</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Annuler</Button>
        <Button>Déployer</Button>
      </CardFooter>
    </Card>
  )
}`;

  const codeToasts = `import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export function ToastDemo() {
  return (
    <div className="flex gap-4">
      <Button variant="outline" onClick={() => toast.success("Enregistré avec succès !")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error("Une erreur s'est produite")}>
        Error
      </Button>
      <Button variant="outline" onClick={() => toast.info("Mise à jour disponible")}>
        Info
      </Button>
      <Button variant="outline" onClick={() => toast.warning("Espace disque faible")}>
        Warning
      </Button>
    </div>
  )
}`;

  const codeBadges = `import { Badge } from "@/components/ui/badge"

export function BadgeDemo() {
  return (
    <div className="flex gap-4">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  )
}`;

  const codeForm = `import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function FormDemo() {
  return (
    <div className="flex w-full max-w-sm items-center space-x-2">
      <Input type="email" placeholder="Email" />
      <Button type="submit">S'abonner</Button>
    </div>
  )
}`;

  const codeThemeToggle = `// Importer le ThemeToggle générique
import { ThemeToggle } from "@/components/theme-toggle"

export function HeaderTheme() {
  return (
    <header className="flex items-center justify-between p-4 border-b">
      <h1>Mon Application</h1>
      {/* Intégration du composant */}
      <ThemeToggle />
    </header>
  )
}`;

  const PreviewWrapper = ({ children }: { children: React.ReactNode }) => (
    <div className="flex items-center justify-center p-8 border rounded-t-lg bg-card/50 backdrop-blur">
      {children}
    </div>
  );

  return (
    <section id="components" className="space-y-6 mt-16 pb-8 border-b">
      <div className="flex items-center gap-2 mb-6 border-b pb-2">
        <Layout className="h-6 w-6 text-accent-500" />
        <h2 className="text-3xl font-bold tracking-tight">Composants (shadcn/ui)</h2>
      </div>

      <p className="text-lg text-muted-foreground mb-4">
        Ce template intègre de nombreux composants pré-configurés de <strong>shadcn/ui</strong> et adaptés à notre système de couleurs <code>oklch</code>.
      </p>

      {/* BUTTONS */}
      <div className="space-y-4 mt-10">
        <h3 className="text-xl font-semibold">1. Buttons</h3>
        <p className="text-muted-foreground text-sm">Le composant fondamental d'action. Les variantes principales :</p>
        <div className="rounded-lg shadow-sm overflow-hidden flex flex-col">
          <PreviewWrapper>
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <Button variant="default">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
          </PreviewWrapper>
          <CodeBlock code={codeButton} language="tsx" className="border-t-0 rounded-t-none" />
        </div>
      </div>

      {/* BADGES */}
      <div className="space-y-4 mt-10">
        <h3 className="text-xl font-semibold">2. Badges</h3>
        <p className="text-muted-foreground text-sm">Bons pour afficher un statut ou un label clé.</p>
        <div className="rounded-lg shadow-sm overflow-hidden flex flex-col">
          <PreviewWrapper>
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </PreviewWrapper>
          <CodeBlock code={codeBadges} language="tsx" className="border-t-0 rounded-t-none" />
        </div>
      </div>

      {/* TOASTS */}
      <div className="space-y-4 mt-10">
        <h3 className="text-xl font-semibold">3. Toasts (Sonner)</h3>
        <p className="text-muted-foreground text-sm">Notifications adaptées aux palettes sémantiques. Cliquez pour tester :</p>
        <div className="rounded-lg shadow-sm overflow-hidden flex flex-col">
          <PreviewWrapper>
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <Button variant="outline" onClick={() => toast.success("Enregistré avec succès !")}>
                Success Toast
              </Button>
              <Button variant="outline" onClick={() => toast.error("Une erreur s'est produite")}>
                Error Toast
              </Button>
              <Button variant="outline" onClick={() => toast.info("Mise à jour disponible")}>
                Info Toast
              </Button>
              <Button variant="outline" onClick={() => toast.warning("Espace disque faible")}>
                Warning Toast
              </Button>
            </div>
          </PreviewWrapper>
          <CodeBlock code={codeToasts} language="tsx" className="border-t-0 rounded-t-none" />
        </div>
      </div>

      {/* FORMS */}
      <div className="space-y-4 mt-10">
        <h3 className="text-xl font-semibold">4. Form Elements (Inputs & Actions)</h3>
        <p className="text-muted-foreground text-sm">Champs de textes simples alignés avec les actions du formulaire.</p>
        <div className="rounded-lg shadow-sm overflow-hidden flex flex-col">
          <PreviewWrapper>
            <div className="flex w-full max-w-sm items-center space-x-2">
              <Input type="email" placeholder="Email" />
              <Button type="submit">S'abonner</Button>
            </div>
          </PreviewWrapper>
          <CodeBlock code={codeForm} language="tsx" className="border-t-0 rounded-t-none" />
        </div>
      </div>

      {/* CARDS */}
      <div className="space-y-4 mt-10">
        <h3 className="text-xl font-semibold">5. Cards</h3>
        <p className="text-muted-foreground text-sm">Conteneurs essentiels pour diviser visuellement l'application.</p>
         <div className="rounded-lg shadow-sm overflow-hidden flex flex-col">
          <PreviewWrapper>
            <Card className="w-full max-w-[350px]">
              <CardHeader>
                <CardTitle>Nouveau Projet</CardTitle>
                <CardDescription>Déployez votre nouveau projet en un clic.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Exemple de configuration.</p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline">Annuler</Button>
                <Button>Déployer</Button>
              </CardFooter>
            </Card>
          </PreviewWrapper>
          <CodeBlock code={codeCard} language="tsx" className="border-t-0 rounded-t-none" />
        </div>
      </div>

      {/* THEME TOGGLE */}
      <div className="space-y-4 mt-10">
        <h3 className="text-xl font-semibold">6. Theme Toggle</h3>
        <p className="text-muted-foreground text-sm">
          Un bouton intelligent prêt à l'emploi qui bascule entre le thème sombre, clair, ou système grâce au support de `next-themes`.
        </p>
        <div className="rounded-lg shadow-sm overflow-hidden flex flex-col">
          <PreviewWrapper>
            <ThemeToggle />
          </PreviewWrapper>
          <CodeBlock code={codeThemeToggle} language="tsx" className="border-t-0 rounded-t-none" />
        </div>
      </div>

    </section>
  );
}
