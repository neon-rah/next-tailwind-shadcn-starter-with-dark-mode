"use client";

import React from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { 
  Box, 
  ArrowLeft, 
  Menu, 
  MousePointer2, 
  Command, 
  Database, 
  Home 
} from "lucide-react";
import Link from "next/link";
import { Toaster } from "@/components/ui/sonner";

import { DocsSidebar } from "@/components/docs/DocsSidebar";
import { InstallationSection } from "@/components/docs/InstallationSection";
import { ColorsSection } from "@/components/docs/ColorsSection";
import { ComponentsSection } from "@/components/docs/ComponentsSection";

import { ButtonsShowcase } from "@/components/showcase/ButtonsShowcase";
import { FormShowcase } from "@/components/showcase/FormShowcase";
import { FeedbackShowcase } from "@/components/showcase/FeedbackShowcase";
import { DataDisplayShowcase } from "@/components/showcase/DataDisplayShowcase";
import { NavigationShowcase } from "@/components/showcase/NavigationShowcase";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Footer } from "@/components/docs/Footer";

export default function DocsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased selection:bg-secondary selection:text-secondary-foreground">
      {/* Header Docs */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] p-0 border-r bg-background/95 backdrop-blur">
                <DocsSidebar className="block flex-1 sm:block md:block h-full border-none w-full bg-transparent static" />
              </SheetContent>
            </Sheet>
            
            <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                <span>Retour</span>
              </Link>
            </Button>

            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-secondary shadow-lg shadow-primary/20">
                <Box className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight hidden sm:inline-block text-balance">Neon Starter Docs</span>
            </Link>
          </div>
          
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="flex flex-1 w-full min-w-0 container mx-auto">
        <DocsSidebar />
        
        <main className="flex-1 min-w-0 px-4 md:px-8 py-8 md:py-12 overflow-hidden">
          <div className="mb-12">
            <h1 className="text-4xl lg:text-5xl tracking-tight font-extrabold mb-4">Documentation</h1>
            <p className="text-xl text-muted-foreground">
              Guide complet du développeur pour l'utilisation, la configuration et la personnalisation de Neon Starter avec des exemples.
            </p>
          </div>

          <article className="space-y-12 min-w-0 overflow-hidden">
            <InstallationSection />
            <ColorsSection />
            <ComponentsSection />

            {/* LIVE PREVIEW SECTIONS FROM HOME PAGE */}
            <section id="components-live-preview" className="mt-16 pt-8 border-t">
              <h3 className="text-2xl font-bold tracking-tight mb-8">
                Aperçu de la Bibliothèque Globale
              </h3>
              
              <Tabs defaultValue="interactives" className="w-full space-y-8">
               <div className="flex w-full overflow-x-auto pb-4 -mb-4">
                 <div className="w-max mx-auto md:mx-0 min-w-full">
                   <TabsList className="flex w-full h-auto p-2 bg-muted/50 backdrop-blur rounded-xl border shadow-sm">
                     <TabsTrigger value="interactives" className="py-2 flex-1 data-[state=active]:bg-primary/10 data-[state=active]:text-primary font-medium rounded-lg transition-all">
                       <MousePointer2 className="w-4 h-4 mr-2" />
                       Intéractions
                     </TabsTrigger>
                     <TabsTrigger value="forms" className="py-2 flex-1 data-[state=active]:bg-secondary/10 data-[state=active]:text-secondary-600 dark:data-[state=active]:text-secondary font-medium rounded-lg transition-all">
                       <Command className="w-4 h-4 mr-2" />
                       Formulaires
                     </TabsTrigger>
                     <TabsTrigger value="data" className="py-2 flex-1 data-[state=active]:bg-accent/10 data-[state=active]:text-accent font-medium rounded-lg transition-all">
                       <Database className="w-4 h-4 mr-2" />
                       Données
                     </TabsTrigger>
                     <TabsTrigger value="navigation" className="py-2 flex-1 data-[state=active]:bg-neutral-200 dark:data-[state=active]:bg-neutral-800 font-medium rounded-lg transition-all">
                       <Menu className="w-4 h-4 mr-2" />
                       Navigation
                     </TabsTrigger>
                   </TabsList>
                 </div>
               </div>

               <div className="mt-8">
                  <TabsContent value="interactives" className="space-y-12 animate-fade-in focus-visible:outline-none">
                     <ButtonsShowcase />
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
            </section>
          </article>
          
          <div className="mt-20">
            <Footer />
          </div>
        </main>
      </div>
      <Toaster />
    </div>
  );
}
