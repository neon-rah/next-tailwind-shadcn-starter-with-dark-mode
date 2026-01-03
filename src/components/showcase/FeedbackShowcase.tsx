"use client";

import * as React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { Terminal, AlertCircle, Bell, Check, Loader2 } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function FeedbackShowcase() {
  const [progress, setProgress] = React.useState(13);

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <Alert>
            <Terminal className="h-4 w-4" />
            <AlertTitle>Information système</AlertTitle>
            <AlertDescription>
              Le système est opérationnel avec Tailwind v4 et React 19.
            </AlertDescription>
          </Alert>

          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Attention requise</AlertTitle>
            <AlertDescription>
              Votre session va expirer dans 5 minutes.
            </AlertDescription>
          </Alert>
          
          <div className="p-4 border rounded-lg space-y-3 bg-card/50">
            <h4 className="text-sm font-medium mb-3">États de chargement & Progression</h4>
            <Progress value={progress} className="w-full" />
            <div className="flex items-center space-x-4 pt-2">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[200px]" />
                <Skeleton className="h-4 w-[150px]" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 p-4 border rounded-lg bg-card/50">
           <h3 className="text-lg font-medium">Overlays & Notifications</h3>
           <p className="text-sm text-muted-foreground mb-4">
             Modales, panneaux latéraux et toasts pour l&apos;interaction utilisateur.
           </p>
           
           <div className="flex flex-wrap gap-4">
             <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Ouvrir Dialog</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Modifier le profil</DialogTitle>
                  <DialogDescription>
                    Faites des changements à votre profil ici. Cliquez sur sauvegarder une fois terminé.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Skeleton className="h-9 col-span-4" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Skeleton className="h-9 col-span-4" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Sauvegarder</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">Ouvrir Sheet</Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Menu de configuration</SheetTitle>
                  <SheetDescription>
                    Accédez à tous les paramètres de l&apos;application depuis ce panneau latéral.
                  </SheetDescription>
                </SheetHeader>
                <div className="py-6 space-y-4">
                   <div className="h-32 rounded-md bg-muted/50 border border-dashed flex items-center justify-center text-muted-foreground">
                     Contenu du panneau
                   </div>
                </div>
              </SheetContent>
            </Sheet>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Bell className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Notifications</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
           </div>
           
           <div className="pt-6 border-t mt-6">
             <h4 className="text-sm font-medium mb-3">Toasts (Sonner)</h4>
             <div className="flex flex-wrap gap-2">
               <Button 
                variant="outline" 
                onClick={() => toast("Message simple", {
                  description: "Ceci est un toast d&apos;information basique."
                })}
              >
                Simple
              </Button>
               <Button 
                variant="outline" 
                className="border-success/50 hover:bg-success/10 hover:text-success"
                onClick={() => toast.success("Opération réussie", {
                  description: "Vos données ont été sauvegardées."
                })}
              >
                <Check className="mr-2 h-4 w-4" />
                Succès
              </Button>
               <Button 
                variant="outline"
                 className="border-destructive/50 hover:bg-destructive/10 hover:text-destructive"
                onClick={() => toast.error("Erreur critique", {
                   description: "Impossible de se connecter au serveur."
                })}
              >
                Erreur
              </Button>
               <Button 
                variant="outline"
                onClick={() => {
                  const promise = new Promise((resolve) => setTimeout(resolve, 2000));
                  toast.promise(promise, {
                    loading: 'Chargement...',
                    success: 'Données chargées !',
                    error: 'Erreur lors du chargement',
                  });
                }}
              >
                <Loader2 className="mr-2 h-4 w-4" />
                Promise
              </Button>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
