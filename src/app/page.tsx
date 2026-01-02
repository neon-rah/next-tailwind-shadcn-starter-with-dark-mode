"use client";

import React, { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "sonner";
import { Loader2, Zap, LayoutDashboard, Settings, User, CheckCircle2 } from "lucide-react";

export default function Home() {
  const [formLoading, setFormLoading] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setTimeout(() => {
      setFormLoading(false);
      toast.success("Message envoyé avec succès !", {
        description: "Nous reviendrons vers vous très prochainement.",
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Navbar */}
      <header className="fixed w-full top-0 z-50 border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg shadow-lg">
              S
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">StarterPro</span>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Documentation</a>
              <a href="#" className="hover:text-primary transition-colors">Composants</a>
              <a href="#" className="hover:text-primary transition-colors">GitHub</a>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-32 pb-20">
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center space-y-8 mb-24 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <Badge variant="soft" className="px-4 py-1.5 text-sm rounded-full mb-4">
            ✨ Nouvelle Version 2.0 Disponible
          </Badge>
          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight max-w-4xl leading-tight">
            Construisez des apps <br className="hidden md:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
              exceptionnelles
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Un starter kit professionnel avec Next.js 15, Tailwind v4 et shadcn/ui. 
            Pensé pour l'expérience utilisateur, optimisé pour la production.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button size="lg" variant="premium" className="h-12 px-8 text-base shadow-primary/25 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300">
              Commencer maintenant
              <Zap className="ml-2 h-4 w-4 fill-white" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-base">
              Voir la documentation
            </Button>
          </div>
        </section>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          <Card className="group hover:border-primary/50 transition-colors duration-300">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <LayoutDashboard className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Architecture Moderne</CardTitle>
              <CardDescription>
                Structure claire et séparation des responsabilités. Code propre et maintenable dès le premier jour.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="group hover:border-secondary/50 transition-colors duration-300">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Settings className="h-6 w-6 text-secondary" />
              </div>
              <CardTitle>Theme System OKLCH</CardTitle>
              <CardDescription>
                Palette de couleurs générée dynamiquement avec OKLCH pour une vibrance parfaite en Light et Dark mode.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="group hover:border-accent/50 transition-colors duration-300">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>Shadcn UI + Icons</CardTitle>
              <CardDescription>
                Collection complète de composants accessibles et icônes Lucide. Prêt à l'emploi.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Interactive Demo Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tight">Composants Premium</h2>
              <p className="text-muted-foreground">
                Une suite complète de composants React conçus pour s'intégrer parfaitement 
                à votre design system.
              </p>
            </div>

            <div className="grid gap-4">
              <Alert variant="success" className="bg-green-50/50 dark:bg-green-900/10 border-green-200 dark:border-green-900">
                 <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                 <AlertTitle className="text-green-800 dark:text-green-300">Tout est opérationnel</AlertTitle>
                 <AlertDescription className="text-green-700 dark:text-green-400">
                   Le système de composants est prêt à être utilisé dans votre application.
                 </AlertDescription>
              </Alert>

              <div className="flex flex-wrap gap-4">
                <Button variant="default">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </div>

               <div className="flex gap-4 items-center">
                 <Badge variant="default">Nouveau</Badge>
                 <Badge variant="secondary">En cours</Badge>
                 <Badge variant="outline">Terminé</Badge>
                 <Badge variant="destructive">Erreur</Badge>
               </div>
            </div>

            <Card className="bg-gradient-to-br from-card to-muted/50">
              <CardHeader>
                  <CardTitle>Dialog & Interactions</CardTitle>
                  <CardDescription>Testez les fenêtres modales et les popups.</CardDescription>
              </CardHeader>
              <CardContent>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full">Ouvrir la modale de démo</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Confirmation d'action</DialogTitle>
                        <DialogDescription>
                          Voulez-vous vraiment effectuer cette action ? Cette opération est irréversible.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="py-4">
                        <p className="text-sm text-foreground">Contenu de la modale ici...</p>
                      </div>
                      <DialogFooter>
                        <Button variant="outline">Annuler</Button>
                        <Button variant="default">Confirmer</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
              </CardContent>
            </Card>
          </div>

          {/* Form Demo */}
          <Card className="shadow-2xl border-primary/10">
            <CardHeader>
              <CardTitle>Créer un compte</CardTitle>
              <CardDescription>
                Exemple de formulaire stylisé avec validation et feedback.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Prénom</label>
                    <Input placeholder="John" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Nom</label>
                    <Input placeholder="Doe" required />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none">Email</label>
                  <Input type="email" placeholder="john@example.com" required />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none">Rôle</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un rôle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dev">Développeur</SelectItem>
                      <SelectItem value="design">Designer</SelectItem>
                      <SelectItem value="manager">Manager</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none">Bio</label>
                  <Textarea placeholder="Dites-nous en plus sur vous..." className="resize-none" />
                </div>

                <Button type="submit" className="w-full" disabled={formLoading} variant="premium">
                  {formLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Traitement...
                    </>
                  ) : (
                    "Créer le compte"
                  )}
                </Button>
              </form>
            </CardContent>
            <CardFooter className="bg-muted/50 px-6 py-4">
              <p className="text-xs text-muted-foreground text-center w-full">
                En cliquant sur créer, vous acceptez nos termes et conditions.
              </p>
            </CardFooter>
          </Card>

        </section>
      </main>

      <footer className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-8 flex items-center justify-between text-muted-foreground text-sm">
          <p>© 2026 Next.js Starter. Tous droits réservés.</p>
          <div className="flex gap-4">
              <a href="#" className="hover:text-foreground">Confidentialité</a>
              <a href="#" className="hover:text-foreground">Termes</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
