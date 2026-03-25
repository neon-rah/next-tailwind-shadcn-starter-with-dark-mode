"use client";

import React, { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Toaster } from "@/components/ui/sonner";
import {
  Palette,
  Zap,
  Layout,
  MousePointer2,
  Database,
  Menu,
  Sparkles,
  Github,
  Command,
  Box,
  Terminal,
  Download,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  MessageCircle,
  Sun,
  Moon,
  Laptop,
  BookOpen
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { ButtonsShowcase } from "@/components/showcase/ButtonsShowcase";
import { FormShowcase } from "@/components/showcase/FormShowcase";
import { FeedbackShowcase } from "@/components/showcase/FeedbackShowcase";
import { DataDisplayShowcase } from "@/components/showcase/DataDisplayShowcase";
import { NavigationShowcase } from "@/components/showcase/NavigationShowcase";
import { toast } from "sonner";

// Personal Information
export const personalInfo = {
  name: 'Haingonirina RAHARISOA',
  title: {
    fr: 'Développeur Full Stack Junior Next, Nest and Spring Boot',
  },
  location: {
    fr: 'Fianarantsoa, Madagascar'
  },
  email: 'haingonirina301@gmail.com',
  phone: '+261 38 71 110 11',
  social: {
    github: 'https://www.github.com/neon-rah',
    linkedin: 'https://www.linkedin.com/in/haingonirina-raharisoa-69594b367',
    whatsapp: '+261 38 71 110 11',
  },
  availability: {
    fr: 'Disponible pour opportunités'
  }
};

export const PROJECT_REPOSITORY = "https://github.com/neon-rah/next-tailwind-shadcn-starter-with-dark-mode.git"

export default function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Commande copiée !", {
      description: text,
    });
  };

  const navLinks = [
    { href: "#features", label: "Fonctionnalités" },
    { href: "#theme", label: "Thème" },
    { href: "#colors", label: "Couleurs" },
    { href: "#components", label: "Composants" },
    { href: "#installation", label: "Installation" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-secondary selection:text-secondary-foreground">
      {/* Navbar / Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-secondary shadow-lg shadow-primary/20">
               <Box className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">Neon Starter</span>
            <Badge variant="secondary" className="hidden sm:inline-flex text-[10px] h-5 px-1.5 rounded-md">v1.0</Badge>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
             <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
               {navLinks.map((link) => (
                 <a key={link.href} href={link.href} className="hover:text-primary transition-colors">
                   {link.label}
                 </a>
               ))}
               <Link href="/docs" className="hover:text-primary transition-colors font-semibold flex items-center gap-1">
                 <BookOpen className="h-4 w-4" />
                 Docs
               </Link>
             </div>
             
             <div className="flex items-center gap-2 ml-2">
               <Button variant="ghost" size="icon" className="hidden sm:inline-flex" asChild>
                 <a href={PROJECT_REPOSITORY} target="_blank" rel="noopener noreferrer">
                   <Github className="h-4 w-4" />
                 </a>
               </Button>
               <ThemeToggle />
             </div>
          </nav>

          {/* Mobile Nav (Burger) */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <Box className="h-5 w-5 text-primary" />
                    Neon Starter
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col  gap-4 mt-8 m-8">
                  {navLinks.map((link) => (
                    <a 
                      key={link.href} 
                      href={link.href} 
                      className="text-lg font-medium hover:text-primary transition-colors py-2 border-b border-muted/50"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                  <Link 
                    href="/docs" 
                    className="text-lg font-bold text-primary hover:text-primary/80 transition-colors py-2 border-b border-muted/50 flex items-center gap-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <BookOpen className="h-5 w-5" />
                    Documentation
                  </Link>
                  <Button className="mt-4 gap-2" asChild>
                     <a href={PROJECT_REPOSITORY} target="_blank" rel="noopener noreferrer">
                       <Github className="h-4 w-4" />
                       GitHub Repo
                     </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center py-20 lg:py-32">
          {/* Background Elements */}
          <div className="absolute inset-0 -z-10">
             <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50 animate-pulse" />
             <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-50 animate-pulse" style={{ animationDelay: "1s" }} />
          </div>

          <div className="container px-4 text-center">
             <Badge className="mb-6 py-1.5 px-4 bg-background/50 backdrop-blur border-primary/20 hover:bg-background/80 transition-all text-primary border shadow-sm animate-fade-in">
               <Sparkles className="mr-2 h-3 w-3" />
               Nouvelle Architecture Disponible
             </Badge>
             
             <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 max-w-4xl mx-auto animate-fade-in delay-100">
               Développez avec <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary animate-gradient">Neon Starter</span>
             </h1>
             
             <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-balance animate-fade-in delay-200">
                Une base Next.js moderne avec Tailwind CSS v4 et shadcn/ui.
               Conçue pour être accessible, performante et visuellement époustouflante.
             </p>
             
             <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in delay-300">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all font-semibold" asChild>
                  <Link href="/docs">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Explorer la Documentation
                  </Link>
                </Button>
                <Button size="lg" variant="secondary" className="h-12 px-8 text-base shadow-lg shadow-secondary/10 hover:shadow-secondary/20 transition-all" asChild>
                  <a href="#installation">
                    <Download className="mr-2 h-4 w-4" />
                    Installation
                  </a>
                </Button>
                 <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur" asChild>
                  <a href={PROJECT_REPOSITORY} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
             </div>
          </div>
        </section>

        <Separator className="max-w-6xl mx-auto opacity-50" />

        {/* FEATURES SECTION */}
        <section id="features" className="container px-4 py-24 space-y-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4 flex items-center justify-center gap-2">
              <Zap className="h-8 w-8 text-yellow-500" />
              Tout ce dont vous avez besoin
            </h2>
            <p className="text-muted-foreground text-lg">
              Une stack technique rigoureusement sélectionnée pour une expérience de développement optimale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors group">
              <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                 <Terminal className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Performance Maximale</h3>
              <p className="text-muted-foreground">
                Propulsé par Next.js 16 (Turbopack) et React 19. Architecture optimisée pour le SEO et la vitesse de chargement instantanée.
              </p>
            </Card>

            <Card className="p-6 border-secondary/20 bg-secondary/5 hover:bg-secondary/10 transition-colors group">
              <div className="h-12 w-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                 <Palette className="h-6 w-6 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Styling Avancé</h3>
              <p className="text-muted-foreground">
                Tailwind CSS v4 avec variables natives. Système de couleurs OKLCH intelligent pour une cohérence parfaite entre les thèmes.
              </p>
            </Card>

            <Card className="p-6 border-accent/20 bg-accent/5 hover:bg-accent/10 transition-colors group">
              <div className="h-12 w-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                 <Layout className="h-6 w-6 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Composants Premium</h3>
              <p className="text-muted-foreground">
                Intégration complète de shadcn/ui. Plus de 40 composants accessibles (WAI-ARIA), réactifs et personnalisables prêts à l&apos;emploi.
              </p>
            </Card>
          </div>
        </section>

        <Separator className="max-w-6xl mx-auto opacity-50" />

        {/* THEME SECTION */}
        <section id="theme" className="py-24 bg-muted/20">
           <div className="container px-4">
             <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8 animate-fade-in-left">
                   <div className="inline-flex items-center rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                      <Sparkles className="mr-2 h-4 w-4" />
                      Apparence Dynamique
                   </div>
                   <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                     Mode Sombre & Clair
                   </h2>
                   <p className="text-lg text-muted-foreground leading-relaxed">
                     Un support natif pour le changement de thème avec <code className="bg-muted px-1 py-0.5 rounded">next-themes</code>. 
                     Basculez instantanément entre les modes ou laissez le système décider. 
                     Les couleurs s&apos;adaptent automatiquement grâce à nos variables CSS OKLCH.
                   </p>
                   
                   <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4 p-4 rounded-lg border bg-background/50 backdrop-blur hover:border-yellow-500/50 transition-colors">
                         <div className="p-2 rounded-md bg-yellow-500/10 text-yellow-500">
                            <Sun className="h-6 w-6" />
                         </div>
                         <div>
                            <h4 className="font-semibold">Mode Clair</h4>
                            <p className="text-sm text-muted-foreground">Optimisé pour la lisibilité, la clarté et l&apos;énergie.</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 rounded-lg border bg-background/50 backdrop-blur hover:border-indigo-500/50 transition-colors">
                         <div className="p-2 rounded-md bg-indigo-500/10 text-indigo-500">
                            <Moon className="h-6 w-6" />
                         </div>
                         <div>
                            <h4 className="font-semibold">Mode Sombre</h4>
                            <p className="text-sm text-muted-foreground">Reposant pour les yeux, élégant, moderne et immersif.</p>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="relative flex justify-center lg:justify-end animate-fade-in-right">
                   <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-full blur-[100px] opacity-20" />
                   <Card className="relative p-12 border-2 border-primary/20 flex flex-col items-center justify-center gap-8 min-h-[400px] w-full max-w-md bg-background/60 backdrop-blur shadow-2xl">
                      <div className="text-center space-y-2">
                         <h3 className="font-semibold text-xl">Essayez le Toggle</h3>
                         <p className="text-sm text-muted-foreground">Cliquez sur le bouton ci-dessous pour voir la magie.</p>
                      </div>
                      <div className="scale-[2] p-4 rounded-2xl bg-muted/50 border border-border/50">
                        <ThemeToggle />
                      </div>
                      <div className="text-xs text-muted-foreground mt-4 flex items-center gap-1">
                        <Laptop className="h-3 w-3" />
                         Synchronisé avec le système
                      </div>
                   </Card>
                </div>
             </div>
           </div>
        </section>

        {/* COLORS PALETTE SHOWCASE */}
        <section id="colors" className="py-24 container px-4">
           <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
                <Palette className="h-8 w-8 text-secondary" />
                Palette Intelligente OKLCH
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Un système de couleurs sémantique qui s&apos;adapte parfaitement aux modes sombre et clair 
                tout en assurant une accessibilité optimale.
              </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Primary */}
              <div className="space-y-3">
                 <div className="h-32 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg shadow-primary/10 flex items-end p-4 text-white font-medium relative overflow-hidden group">
                    <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity" />
                    <span>Primary (Violet)</span>
                 </div>
                 <div className="grid grid-cols-5 gap-1">
                    {[50,100,200,300,400,500,600,700,800,900].map(v => (
                       <div 
                         key={v} 
                         className="h-8 w-full rounded-md shadow-sm transition-transform hover:scale-105" 
                         style={{ backgroundColor: `var(--primary-${v})` }}
                         title={`primary-${v}`} 
                       />
                    ))}
                 </div>
                 <p className="text-xs text-muted-foreground mt-2">Utilisé pour les actions principales et la marque.</p>
              </div>

              {/* Secondary */}
              <div className="space-y-3">
                 <div className="h-32 rounded-xl bg-gradient-to-br from-secondary-400 to-secondary-600 shadow-lg shadow-secondary/10 flex items-end p-4 text-secondary-foreground font-medium relative overflow-hidden group">
                    <div className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-10 transition-opacity" />
                    <span>Secondary (Turquoise)</span>
                 </div>
                  <div className="grid grid-cols-5 gap-1">
                    {[50,100,200,300,400,500,600,700,800,900].map(v => (
                       <div 
                         key={v} 
                         className="h-8 w-full rounded-md shadow-sm transition-transform hover:scale-105" 
                         style={{ backgroundColor: `var(--secondary-${v})` }} 
                         title={`secondary-${v}`} 
                       />
                    ))}
                 </div>
                 <p className="text-xs text-muted-foreground mt-2">Pour les accents vifs et les éléments décoratifs.</p>
              </div>

               {/* Accent */}
              <div className="space-y-3">
                 <div className="h-32 rounded-xl bg-gradient-to-br from-accent-400 to-accent-600 shadow-lg shadow-accent/10 flex items-end p-4 text-white font-medium relative overflow-hidden group">
                    <div className="absolute inset-0 bg-accent opacity-0 group-hover:opacity-10 transition-opacity" />
                    <span>Accent (Corail)</span>
                 </div>
                  <div className="grid grid-cols-5 gap-1">
                    {[50,100,200,300,400,500,600,700,800,900].map(v => (
                       <div 
                         key={v} 
                         className="h-8 w-full rounded-md shadow-sm transition-transform hover:scale-105" 
                         style={{ backgroundColor: `var(--accent-${v})` }} 
                         title={`accent-${v}`} 
                       />
                    ))}
                 </div>
                 <p className="text-xs text-muted-foreground mt-2">Pour les alertes et les points d&apos;attention.</p>
              </div>

              {/* Neutrals */}
              <div className="space-y-3">
                 <div className="h-32 rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-950 shadow-lg flex items-end p-4 text-white font-medium border border-border">
                    <span>Neutrals</span>
                 </div>
                  <div className="grid grid-cols-5 gap-1">
                    {[50,100,200,300,400,500,600,700,800,900].map(v => (
                       <div 
                         key={v} 
                         className="h-8 w-full rounded-md border border-border/20 shadow-sm transition-transform hover:scale-105" 
                         style={{ backgroundColor: `var(--neutral-${v})` }} 
                         title={`neutral-${v}`} 
                       />
                    ))}
                 </div>
                 <p className="text-xs text-muted-foreground mt-2">Structure, typographie et arrière-plans.</p>
              </div>
           </div>
        </section>

        {/* COMPONENTS SHOWCASE */}
        <section id="components" className="py-24 bg-muted/30">
          <div className="container px-4">
             <div className="text-center mb-16">
               <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
                 <Layout className="h-8 w-8 text-primary" />
                 Bibliothèque de Composants
               </h2>
               <p className="text-muted-foreground max-w-2xl mx-auto">
                 Plus de 40 composants pré-configurés, accessibles et prêts à l&apos;emploi.
               </p>
             </div>

             <Tabs defaultValue="interactives" className="w-full space-y-8">
               <div className="flex justify-center">
                  <ScrollArea className="max-w-[100vw]">
                     <TabsList className="grid w-full h-auto grid-cols-4 min-w-[500px] p-2 bg-background/80 backdrop-blur rounded-xl border shadow-sm">
                       <TabsTrigger value="interactives" className="py-3 data-[state=active]:bg-primary/10 data-[state=active]:text-primary font-medium rounded-lg transition-all">
                         <MousePointer2 className="w-4 h-4 mr-2" />
                         Intéractions
                       </TabsTrigger>
                       <TabsTrigger value="forms" className="py-3 data-[state=active]:bg-secondary/10 data-[state=active]:text-secondary-600 dark:data-[state=active]:text-secondary font-medium rounded-lg transition-all">
                         <Command className="w-4 h-4 mr-2" />
                         Formulaires
                       </TabsTrigger>
                       <TabsTrigger value="data" className="py-3 data-[state=active]:bg-accent/10 data-[state=active]:text-accent font-medium rounded-lg transition-all">
                         <Database className="w-4 h-4 mr-2" />
                         Données
                       </TabsTrigger>
                       <TabsTrigger value="navigation" className="py-3 data-[state=active]:bg-neutral-200 dark:data-[state=active]:bg-neutral-800 font-medium rounded-lg transition-all">
                         <Menu className="w-4 h-4 mr-2" />
                         Navigation
                       </TabsTrigger>
                     </TabsList>
                  </ScrollArea>
               </div>

               <div className="mt-8">
                  <TabsContent value="interactives" className="space-y-12 animate-fade-in focus-visible:outline-none">
                     <ButtonsShowcase />
                     <Separator />
                     <FeedbackShowcase />
                  </TabsContent>

                  <TabsContent value="forms" className="space-y-12 animate-fade-in focus-visible:outline-none">
                     <FormShowcase />
                  </TabsContent>

                  <TabsContent value="data" className="space-y-12 animate-fade-in focus-visible:outline-none">
                     <DataDisplayShowcase />
                  </TabsContent>
                  
                  <TabsContent value="navigation" className="space-y-12 animate-fade-in focus-visible:outline-none">
                     <NavigationShowcase />
                  </TabsContent>
               </div>
             </Tabs>
          </div>
        </section>

        {/* INSTALLATION SECTION */}
        <section id="installation" className="py-24 container px-4">
           <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">Démarrage Rapide</Badge>
              <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
                <Terminal className="h-8 w-8 text-primary" />
                Installation & Configuration
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Suivez ces étapes simples pour lancer votre projet en quelques minutes.
              </p>
           </div>

           <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-2">
              <Card className="p-6 border-primary/20 bg-primary/5">
                 <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                   <CheckCircle2 className="h-5 w-5 text-primary" />
                   Prérequis
                 </h3>
                 <ul className="space-y-3">
                   <li className="flex items-center gap-3 text-sm text-foreground/80">
                     <div className="h-2 w-2 rounded-full bg-secondary" />
                     Node.js 18.17 ou supérieur
                   </li>
                   <li className="flex items-center gap-3 text-sm text-foreground/80">
                     <div className="h-2 w-2 rounded-full bg-secondary" />
                     Git installé sur votre machine
                   </li>
                   <li className="flex items-center gap-3 text-sm text-foreground/80">
                      <div className="h-2 w-2 rounded-full bg-secondary" />
                      pnpm (recommandé), npm ou yarn
                   </li>
                 </ul>
              </Card>

              <Card className="p-6">
                 <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                   <Download className="h-5 w-5 text-secondary" />
                   Cloner le projet
                 </h3>
                 <div className="space-y-4">
                   <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground">Https Clone</label>
                      <div className="relative group">
                        <div className="bg-muted p-3 rounded-md font-mono text-sm text-foreground pr-10 overflow-x-auto whitespace-nowrap">
                          git clone https://github.com/neon-rah/next-tailwind-shadcn-starter.git
                        </div>
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="absolute right-1 top-1 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => copyToClipboard('git clone https://github.com/neon-rah/next-tailwind-shadcn-starter.git')}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                   </div>
                 </div>
              </Card>

              <Card className="p-6 md:col-span-2 bg-neutral-950 text-neutral-50 border-neutral-800">
                 <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                   <Terminal className="h-5 w-5 text-green-400" />
                   Commandes d&apos;installation
                 </h3>
                 <div className="space-y-4 font-mono text-sm">
                    <div className="space-y-2">
                       <p className="text-neutral-400"># 1. Accéder au dossier</p>
                       <div className="flex items-center justify-between group rounded p-2 hover:bg-neutral-900 transition-colors">
                          <span>cd next-tailwind-shadcn-starter</span>
                          <Copy 
                            className="h-4 w-4 opacity-0 group-hover:opacity-100 cursor-pointer text-neutral-400 hover:text-white" 
                            onClick={() => copyToClipboard('cd next-tailwind-shadcn-starter')}
                          />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <p className="text-neutral-400"># 2. Installer les dépendances</p>
                       <div className="flex items-center justify-between group rounded p-2 hover:bg-neutral-900 transition-colors">
                          <span>pnpm install</span>
                          <Copy 
                            className="h-4 w-4 opacity-0 group-hover:opacity-100 cursor-pointer text-neutral-400 hover:text-white" 
                            onClick={() => copyToClipboard('pnpm install')}
                          />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <p className="text-neutral-400"># 3. Lancer le serveur de développement</p>
                       <div className="flex items-center justify-between group rounded p-2 hover:bg-neutral-900 transition-colors">
                          <span>pnpm dev</span>
                          <Copy 
                            className="h-4 w-4 opacity-0 group-hover:opacity-100 cursor-pointer text-neutral-400 hover:text-white" 
                            onClick={() => copyToClipboard('pnpm dev')}
                          />
                       </div>
                    </div>
                 </div>
              </Card>
           </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t bg-background/50 backdrop-blur pt-12 pb-8">
            <div className="container px-4">
               <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-12">
                  <div className="space-y-4">
                     <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-secondary">
                          <Box className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-bold text-lg">Neon Starter</span>
                     </div>
                     <p className="text-sm text-muted-foreground leading-relaxed">
                        Le template ultime pour vos prochains projets web. Moderne, rapide et performant.
                     </p>
                  </div>

                  <div className="space-y-4">
                     <h4 className="font-semibold text-foreground">Contact</h4>
                     <ul className="space-y-3 text-sm text-muted-foreground">
                        <li className="flex items-center gap-3 hover:text-primary transition-colors cursor-pointer group">
                           <div className="flex h-8 w-8 items-center justify-center rounded-md bg-muted group-hover:bg-primary/10 transition-colors">
                              <Mail className="h-4 w-4 text-primary" />
                           </div>
                           {personalInfo.email}
                        </li>
                        <li className="flex items-center gap-3 hover:text-primary transition-colors cursor-pointer group">
                           <div className="flex h-8 w-8 items-center justify-center rounded-md bg-muted group-hover:bg-primary/10 transition-colors">
                              <Phone className="h-4 w-4 text-primary" />
                           </div>
                           {personalInfo.phone}
                        </li>
                        <li className="flex items-center gap-3 hover:text-primary transition-colors cursor-pointer group">
                            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-muted group-hover:bg-primary/10 transition-colors">
                              <MapPin className="h-4 w-4 text-primary" />
                           </div>
                           {personalInfo.location.fr}
                        </li>
                     </ul>
                  </div>

                  <div className="space-y-4">
                     <h4 className="font-semibold text-foreground">Réseaux</h4>
                     <div className="flex gap-2">
                        <Button variant="outline" size="icon" className="h-10 w-10 rounded-md hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-all" asChild>
                           <a href={personalInfo.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                              <Github className="h-5 w-5" />
                           </a>
                        </Button>
                        <Button variant="outline" size="icon" className="h-10 w-10 rounded-md hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-all" asChild>
                           <a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                              <Linkedin className="h-5 w-5" />
                           </a>
                        </Button>
                        <Button variant="outline" size="icon" className="h-10 w-10 rounded-md hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-all" asChild>
                           <a href={`https://wa.me/${personalInfo.social.whatsapp.replace(/\s+/g, '')}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                              <MessageCircle className="h-5 w-5" />
                           </a>
                        </Button>
                     </div>
                  </div>
                  
                  <div className="space-y-4">
                     <h4 className="font-semibold text-foreground">Statut</h4>
                     <div className="flex items-center gap-2 text-sm text-green-500 font-medium bg-green-500/10 px-3 py-1 rounded-full w-fit">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        {personalInfo.availability.fr}
                     </div>
                     <p className="text-xs text-muted-foreground mt-2">
                       {personalInfo.title.fr}
                     </p>
                  </div>
               </div>
               
               <Separator className="mb-8" />
               
               <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                  <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} {personalInfo.name}. Tous droits réservés.
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    Fait avec <span className="text-red-500">♥</span> à Madagascar
                  </p>
               </div>
            </div>
        </footer>
      </main>
      <Toaster />
    </div>
  );
}