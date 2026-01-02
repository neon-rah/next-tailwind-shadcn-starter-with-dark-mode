"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";
import { 
  Palette, 
  Zap, 
  Code, 
  CheckCircle, 
  Github, 
  Terminal,
  Moon,
  Sun,
  Layers,
  Component,
  Sparkles
} from "lucide-react";

export default function DocumentationPage() {
  const colors = [
    { name: "Primary", value: "bg-primary", text: "text-primary-foreground", var: "--primary" },
    { name: "Secondary", value: "bg-secondary", text: "text-secondary-foreground", var: "--secondary" },
    { name: "Accent", value: "bg-accent", text: "text-accent-foreground", var: "--accent" },
    { name: "Muted", value: "bg-muted", text: "text-muted-foreground", var: "--muted" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-primary to-secondary">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Nexus Starter</h1>
              <p className="text-xs text-muted-foreground">v2.0</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 text-sm hover:text-primary transition-colors"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container px-4 py-12">
        {/* Hero */}
        <div className="mb-16 text-center">
          <Badge className="mb-4 bg-secondary/20 text-secondary-foreground border-secondary/30">
            <Zap className="mr-2 h-3 w-3" />
            Next.js 15 + Tailwind v4
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Documentation du <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Starter Kit</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Un template moderne avec shadcn/ui, mode dark/light automatique et palette OKLCH
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="gap-2">
              <Terminal className="h-4 w-4" />
              Commencer
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              <Code className="h-4 w-4" />
              Voir le code
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Card className="border-primary/20">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Palette className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Theme System</CardTitle>
              <CardDescription>
                Palette OKLCH avec violet, turquoise vibrant et corail
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-secondary/20">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                <Component className="h-6 w-6 text-secondary" />
              </div>
              <CardTitle>Composants</CardTitle>
              <CardDescription>
                shadcn/ui intégré avec +40 composants accessibles
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-accent/20">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Layers className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>Dark/Light Mode</CardTitle>
              <CardDescription>
                Basculer automatiquement selon les préférences système
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Palette Colors */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Palette className="h-6 w-6 text-primary" />
            Palette de Couleurs
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {colors.map((color) => (
              <div key={color.name} className="space-y-2">
                <div className={`h-24 rounded-lg ${color.value} ${color.text} flex items-center justify-center font-medium`}>
                  {color.name}
                </div>
                <p className="text-sm text-muted-foreground text-center">{color.var}</p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border p-6 bg-muted/30">
            <h3 className="font-semibold mb-4">Couleurs OKLCH</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="h-6 rounded bg-primary-500"></div>
                <p className="text-xs">Primary 500</p>
              </div>
              <div className="space-y-2">
                <div className="h-6 rounded bg-secondary-500"></div>
                <p className="text-xs">Secondary 500</p>
              </div>
              <div className="space-y-2">
                <div className="h-6 rounded bg-accent-500"></div>
                <p className="text-xs">Accent 500</p>
              </div>
            </div>
          </div>
        </section>

        <Separator className="my-12" />

        {/* Components Demo */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Component className="h-6 w-6 text-secondary" />
            Composants Disponibles
          </h2>

          <Tabs defaultValue="buttons" className="mb-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="buttons">Boutons</TabsTrigger>
              <TabsTrigger value="inputs">Formulaires</TabsTrigger>
              <TabsTrigger value="feedback">Feedback</TabsTrigger>
            </TabsList>
            
            <TabsContent value="buttons" className="space-y-6 pt-6">
              <div className="flex flex-wrap gap-4">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </div>
            </TabsContent>
            
            <TabsContent value="inputs" className="space-y-6 pt-6">
              <div className="space-y-4 max-w-md">
                <Input placeholder="Entrez votre email" />
                <Input placeholder="Mot de passe" type="password" />
                <div className="flex items-center space-x-2">
                  <Switch id="airplane-mode" />
                  <label htmlFor="airplane-mode">Mode avion</label>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="feedback" className="space-y-6 pt-6">
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Succès</AlertTitle>
                <AlertDescription>
                  Opération réussie avec succès.
                </AlertDescription>
              </Alert>
              
              <Alert variant="destructive">
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Erreur</AlertTitle>
                <AlertDescription>
                  Une erreur s'est produite lors du traitement.
                </AlertDescription>
              </Alert>
            </TabsContent>
          </Tabs>
        </section>

        {/* Theme Toggle Demo */}
        <section className="mb-16">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Moon className="h-5 w-5 text-muted-foreground" />
                <Sun className="h-5 w-5 text-muted-foreground" />
                Mode Dark/Light
              </CardTitle>
              <CardDescription>
                Testez le toggle de thème en direct
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center gap-6 p-8">
                <div className="text-4xl">
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Aa
                  </span>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-sm text-muted-foreground">Light</div>
                  <ThemeToggle />
                  <div className="text-sm text-muted-foreground">Dark</div>
                </div>
                
                <p className="text-sm text-center text-muted-foreground max-w-md">
                  Le thème s'adapte automatiquement aux préférences de votre système.
                  Essayez de basculer entre les modes pour voir les changements.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Installation */}
        <section className="rounded-lg bg-gradient-to-br from-primary/5 to-secondary/5 border p-8">
          <h2 className="text-2xl font-bold mb-4">Installation Rapide</h2>
          
          <div className="space-y-4">
            <div className="rounded-lg bg-black text-white p-4 font-mono text-sm">
              <code>npx create-next-app@latest my-app --template nexus-starter</code>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h3 className="font-semibold">Dépendances</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Next.js 15
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Tailwind CSS v4
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    shadcn/ui
                  </li>
                </ul>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-semibold">Fonctionnalités</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Theme System OKLCH
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Dark/Light Mode
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Composants accessibles
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 mt-12">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="font-medium">Nexus Starter</p>
                <p className="text-sm text-muted-foreground">Template Next.js moderne</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm hover:text-primary transition-colors">Docs</a>
              <a href="#" className="text-sm hover:text-secondary transition-colors">GitHub</a>
              <a href="#" className="text-sm hover:text-accent transition-colors">Changelog</a>
            </div>
          </div>
          
          <Separator className="my-6" />
          
          <p className="text-center text-sm text-muted-foreground">
            MIT License © 2024. Starter kit développé avec ❤️ pour la communauté.
          </p>
        </div>
      </footer>
    </div>
  );
}