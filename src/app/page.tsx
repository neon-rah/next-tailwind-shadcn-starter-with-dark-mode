"use client";

import React from "react";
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
  Search,
  Box
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";

import { ButtonsShowcase } from "@/components/showcase/ButtonsShowcase";
import { FormShowcase } from "@/components/showcase/FormShowcase";
import { FeedbackShowcase } from "@/components/showcase/FeedbackShowcase";
import { DataDisplayShowcase } from "@/components/showcase/DataDisplayShowcase";
import { NavigationShowcase } from "@/components/showcase/NavigationShowcase";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-secondary selection:text-secondary-foreground">
      {/* Navbar / Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-secondary shadow-lg shadow-primary/20">
               <Box className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">Nexus Kit</span>
            <Badge variant="secondary" className="hidden sm:inline-flex text-[10px] h-5 px-1.5 rounded-md">v2.0</Badge>
          </div>
          
          <nav className="flex items-center gap-4">
             <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
               <a href="#features" className="hover:text-primary transition-colors">Fonctionnalités</a>
               <a href="#components" className="hover:text-primary transition-colors">Composants</a>
               <a href="#colors" className="hover:text-primary transition-colors">Couleurs</a>
             </div>
             
             <div className="flex items-center gap-2 ml-2">
               <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
                 <Github className="h-4 w-4" />
               </Button>
               <ThemeToggle />
             </div>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden py-24 lg:py-32">
          {/* Background Elements */}
          <div className="absolute inset-0 -z-10">
             <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50 animate-pulse" />
             <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-50 animate-pulse" style={{ animationDelay: "1s" }} />
          </div>

          <div className="container px-4 text-center">
             <Badge className="mb-6 py-1.5 px-4 bg-background/50 backdrop-blur border-primary/20 hover:bg-background/80 transition-all text-primary border shadow-sm">
               <Sparkles className="mr-2 h-3 w-3 text-secondary" />
               Nouvelle Architecture Disponible
             </Badge>
             
             <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 max-w-4xl mx-auto">
               Développez avec <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary animate-gradient">Élégance</span> et Rapidité
             </h1>
             
             <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-balance">
               Une collection complète de composants React, construite avec Tailwind CSS v4 et shadcn/ui. 
               Conçue pour être accessible, performante et visuellement époustouflante.
             </p>
             
             <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">
                  <Zap className="mr-2 h-4 w-4" />
                  Commencer l'Intégration
                </Button>
                 <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub Repository
                </Button>
             </div>
          </div>
        </section>

        <Separator className="max-w-6xl mx-auto opacity-50" />

        {/* COLORS PALETTE SHOWCASE */}
        <section id="colors" className="py-20 container px-4">
           <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
                <Palette className="h-8 w-8 text-secondary" />
                Palette Intelligente OKLCH
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Un système de couleurs sémantique qui s'adapte parfaitement aux modes sombre et clair 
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
                       <div key={v} className={`h-8 w-full rounded-md bg-primary-${v} shadow-sm`} title={`primary-${v}`} />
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
                       <div key={v} className={`h-8 w-full rounded-md bg-secondary-${v} shadow-sm`} title={`secondary-${v}`} />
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
                       <div key={v} className={`h-8 w-full rounded-md bg-accent-${v} shadow-sm`} title={`accent-${v}`} />
                    ))}
                 </div>
                 <p className="text-xs text-muted-foreground mt-2">Pour les alertes et les points d'attention.</p>
              </div>

              {/* Neutrals */}
              <div className="space-y-3">
                 <div className="h-32 rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-950 shadow-lg flex items-end p-4 text-white font-medium border border-border">
                    <span>Neutrals</span>
                 </div>
                  <div className="grid grid-cols-5 gap-1">
                    {[50,100,200,300,400,500,600,700,800,900].map(v => (
                       <div key={v} className={`h-8 w-full rounded-md bg-neutral-${v} border border-border shadow-sm`} title={`neutral-${v}`} />
                    ))}
                 </div>
                 <p className="text-xs text-muted-foreground mt-2">Structure, typographie et arrière-plans.</p>
              </div>
           </div>
        </section>

        {/* COMPONENTS SHOWCASE */}
        <section id="components" className="py-20 bg-muted/30">
          <div className="container px-4">
             <div className="text-center mb-16">
               <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
                 <Layout className="h-8 w-8 text-primary" />
                 Bibliothèque de Composants
               </h2>
               <p className="text-muted-foreground max-w-2xl mx-auto">
                 Plus de 40 composants pré-configurés, accessibles et prêts à l'emploi.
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
                     
                     <div className="space-y-4">
                        <div className="flex items-center justify-between">
                           <h3 className="text-xl font-semibold tracking-tight">Boutons & Actions</h3>
                           <Separator className="w-1/2" />
                        </div>
                        <ButtonsShowcase />
                     </div>

                     <Separator />
                     
                     <div className="space-y-4">
                        <div className="flex items-center justify-between">
                           <h3 className="text-xl font-semibold tracking-tight">Feedback & Overlays</h3>
                           <Separator className="w-1/2" />
                        </div>
                        <FeedbackShowcase />
                     </div>

                  </TabsContent>

                  <TabsContent value="forms" className="space-y-12 animate-fade-in focus-visible:outline-none">
                     <div className="space-y-4">
                         <div className="flex items-center justify-between">
                           <h3 className="text-xl font-semibold tracking-tight">Éléments de Formulaire</h3>
                           <Separator className="w-1/2" />
                        </div>
                        <FormShowcase />
                     </div>
                  </TabsContent>

                  <TabsContent value="data" className="space-y-12 animate-fade-in focus-visible:outline-none">
                     <div className="space-y-4">
                        <div className="flex items-center justify-between">
                           <h3 className="text-xl font-semibold tracking-tight">Affichage de Données</h3>
                           <Separator className="w-1/2" />
                        </div>
                        <DataDisplayShowcase />
                     </div>
                  </TabsContent>
                  
                  <TabsContent value="navigation" className="space-y-12 animate-fade-in focus-visible:outline-none">
                     <div className="space-y-4">
                        <div className="flex items-center justify-between">
                           <h3 className="text-xl font-semibold tracking-tight">Systèmes de Navigation</h3>
                           <Separator className="w-1/2" />
                        </div>
                        <NavigationShowcase />
                     </div>
                  </TabsContent>
               </div>
             </Tabs>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t bg-background/50 backdrop-blur py-12">
            <div className="container px-4 text-center">
               <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                 Construit avec <Zap className="h-4 w-4 text-yellow-500 fill-yellow-500" /> par 
                 <span className="font-semibold text-foreground">Nexus Team</span>
               </p>
               <div className="mt-4 flex justify-center gap-4 text-muted-foreground">
                  <span className="text-xs">Next.js 15</span>
                  <span className="text-xs">•</span>
                  <span className="text-xs">Tailwind v4</span>
                  <span className="text-xs">•</span>
                  <span className="text-xs">shadcn/ui</span>
               </div>
            </div>
        </footer>
      </main>
      <Toaster />
    </div>
  );
}