import React from "react";
import { Layout } from "lucide-react";
import { CodeBlock } from "./CodeBlock";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import Link from "next/link";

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
    <div className="flex flex-col sm:flex-row w-full max-w-sm items-center gap-2">
      <Input type="email" placeholder="Email" className="w-full" />
      <Button type="submit" className="w-full sm:w-auto">S'abonner</Button>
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

  const [date, setDate] = React.useState<Date | undefined>(new Date());

  const codeSkeleton = `import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonDemo() {
  return (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  )
}`;

  const codeFormsAdvanced = `import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"

export function AdvancedInputsDemo() {
  return (
    <div className="space-y-8">
      <div>
        <Label>Select</Label>
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Thème" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="light">Clair</SelectItem>
            <SelectItem value="dark">Sombre</SelectItem>
            <SelectItem value="system">Système</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Radio Group</Label>
        <RadioGroup defaultValue="option-one">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-one" id="option-one" />
            <Label htmlFor="option-one">Option Un</Label>
          </div>
        </RadioGroup>
      </div>

      <div>
        <Label>Date Picker (Calendar)</Label>
        <Calendar mode="single" className="rounded-md border shadow" />
      </div>
    </div>
  )
}`;

  const codeTable = `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function TableDemo() {
  return (
    <Table className="max-w-[500px]">
      <TableCaption>Une liste des factures récentes.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Facture</TableHead>
          <TableHead>Statut</TableHead>
          <TableHead className="text-right">Montant</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">INV001</TableCell>
          <TableCell>Payé</TableCell>
          <TableCell className="text-right">250.00 €</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}`;

  const codeNavigation = `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import Link from "next/link"

export function NavDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Produit</NavigationMenuTrigger>
          <NavigationMenuContent className="z-100">
            <ul className="grid gap-3 p-4 md:w-[400px]">
              <li>
                <div className="text-sm font-medium leading-none mb-2">Introduction</div>
                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">Apprenez les bases.</p>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}`;

  const PreviewWrapper = ({ children }: { children: React.ReactNode }) => (
    <div className="relative z-10 flex items-center justify-center p-4 sm:p-8 border-b rounded-t-lg bg-card/50 backdrop-blur overflow-visible">
      <div className="w-full flex justify-center overflow-visible">
        {children}
      </div>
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
        <div className="rounded-lg shadow-sm flex flex-col border">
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
        <div className="rounded-lg shadow-sm flex flex-col border">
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
        <div className="rounded-lg shadow-sm flex flex-col border">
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
        <div className="rounded-lg shadow-sm flex flex-col border">
          <PreviewWrapper>
            <div className="flex flex-col sm:flex-row w-full max-w-sm items-center gap-2">
              <Input type="email" placeholder="Email" className="w-full" />
              <Button type="submit" className="w-full sm:w-auto">S'abonner</Button>
            </div>
          </PreviewWrapper>
          <CodeBlock code={codeForm} language="tsx" className="border-t-0 rounded-t-none" />
        </div>
      </div>

      {/* CARDS */}
      <div className="space-y-4 mt-10">
        <h3 className="text-xl font-semibold">5. Cards</h3>
        <p className="text-muted-foreground text-sm">Conteneurs essentiels pour diviser visuellement l'application.</p>
         <div className="rounded-lg shadow-sm flex flex-col border">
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
        <div className="rounded-lg shadow-sm flex flex-col border">
          <PreviewWrapper>
            <ThemeToggle />
          </PreviewWrapper>
          <CodeBlock code={codeThemeToggle} language="tsx" className="border-t-0 rounded-t-none" />
        </div>
      </div>

      {/* SKELETON */}
      <div className="space-y-4 mt-10">
        <h3 className="text-xl font-semibold">7. Skeleton</h3>
        <p className="text-muted-foreground text-sm">Composant de chargement pour afficher un espace réservé visuel interactif.</p>
        <div className="rounded-lg shadow-sm flex flex-col border">
          <PreviewWrapper>
            <div className="flex flex-wrap items-center gap-4 justify-center">
              <Skeleton className="h-12 w-12 shrink-0 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[200px] sm:w-[250px]" />
                <Skeleton className="h-4 w-[150px] sm:w-[200px]" />
              </div>
            </div>
          </PreviewWrapper>
          <CodeBlock code={codeSkeleton} language="tsx" className="border-t-0 rounded-t-none" />
        </div>
      </div>

      {/* ADVANCED FORMS */}
      <div className="space-y-4 mt-10">
        <h3 className="text-xl font-semibold">8. Inputs Avancés (Select, Radio, Date)</h3>
        <p className="text-muted-foreground text-sm">Des contrôles de formulaires avancés avec un design élégant.</p>
        <div className="rounded-lg shadow-sm flex flex-col border">
          <PreviewWrapper>
            <div className="grid gap-12 sm:grid-cols-3 max-w-full items-start">
              <div className="space-y-4">
                <Label>Select</Label>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Thème" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Clair</SelectItem>
                    <SelectItem value="dark">Sombre</SelectItem>
                    <SelectItem value="system">Système</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <Label>Radio Group</Label>
                <RadioGroup defaultValue="option-one">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option-one" id="r-one" />
                    <Label htmlFor="r-one" className="cursor-pointer">Option 1</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option-two" id="r-two" />
                    <Label htmlFor="r-two" className="cursor-pointer">Option 2</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-4 flex flex-col items-center">
                <Label className="self-start">Date</Label>
                <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border shadow-sm bg-background" />
              </div>
            </div>
          </PreviewWrapper>
          <CodeBlock code={codeFormsAdvanced} language="tsx" className="border-t-0 rounded-t-none" />
        </div>
      </div>

      {/* TABLE */}
      <div className="space-y-4 mt-10">
        <h3 className="text-xl font-semibold">9. Table de Données</h3>
        <p className="text-muted-foreground text-sm">Affichage de données structurées de manière claire et adaptée.</p>
        <div className="rounded-lg shadow-sm flex flex-col border">
          <PreviewWrapper>
            <div className="w-full max-w-xl mx-auto rounded-xl bg-background/50 overflow-x-auto shadow-sm">
             <Table className="min-w-[400px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Facture</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Montant</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">INV001</TableCell>
                  <TableCell><Badge variant="default">Payé</Badge></TableCell>
                  <TableCell className="text-right">250.00 €</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">INV002</TableCell>
                  <TableCell><Badge variant="secondary">En attente</Badge></TableCell>
                  <TableCell className="text-right">150.00 €</TableCell>
                </TableRow>
              </TableBody>
             </Table>
            </div>
          </PreviewWrapper>
          <CodeBlock code={codeTable} language="tsx" className="border-t-0 rounded-t-none" />
        </div>
      </div>

      {/* NAVIGATION */}
      <div className="space-y-4 mt-10">
        <h3 className="text-xl font-semibold">10. Navigation Menu</h3>
        <p className="text-muted-foreground text-sm">Menus déroulants élégants pour structurer la navigation de vos applications (WAI-ARIA supporté).</p>
        <div className="rounded-lg shadow-sm flex flex-col border">
          <PreviewWrapper>
            <NavigationMenu className="w-full max-w-full justify-center">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Produit</NavigationMenuTrigger>
                  <NavigationMenuContent className="z-[100]">
                    <ul className="grid gap-3 p-4 w-[280px] sm:w-[350px] md:w-[400px]">
                      <li>
                        <div className="text-sm font-medium leading-none mb-2">Introduction</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">Apprenez les bases de ce starter pack pour le configurer en un rien de temps.</p>
                      </li>
                      <li>
                        <div className="text-sm font-medium leading-none mb-2 mt-4 text-primary">Composants</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">Aperçu rapide et réutilisable.</p>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/docs" legacyBehavior passHref>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      Documentation
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </PreviewWrapper>
          <CodeBlock code={codeNavigation} language="tsx" className="border-t-0 rounded-t-none" />
        </div>
      </div>

    </section>
  );
}
