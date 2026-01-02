"use client"

import * as React from "react"
import { ExternalLink, Github, LayoutDashboard, Terminal, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"

// Schéma de validation simple pour la démo
const formSchema = z.object({
  email: z.string().email({
    message: "L'email doit être valide.",
  }),
})

export default function Home() {
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    // Simuler un chargement
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast.success("Formulaire envoyé !", {
      description: `Email: ${values.email}`,
    })
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 flex h-14 items-center gap-4 border-b bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <LayoutDashboard className="h-6 w-6" />
          <span>Starter Pro</span>
        </div>
        <nav className="flex flex-1 items-center gap-4 text-sm font-medium text-muted-foreground">
          <Link href="#" className="hover:text-foreground transition-colors">Documentation</Link>
          <Link href="#" className="hover:text-foreground transition-colors">Composants</Link>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="icon" asChild>
            <Link href="https://github.com" target="_blank">
              <Github className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 space-y-8 p-8 pt-6">
        
        {/* Hero Section */}
        <div className="flex flex-col items-center justify-center space-y-4 text-center py-12 animate-fade-in">
          <Badge variant="secondary" className="mb-2">v1.0.0 - Production Ready</Badge>
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl text-foreground">
            Next.js + Tailwind v4 + <span className="text-primary">shadcn/ui</span>
          </h1>
          <p className="max-w-[700px] text-lg text-muted-foreground">
            Un starter kit professionnel, propre et performant. Thèmes CSS variables, architecture claire et composants prêts à l'emploi.
          </p>
          <div className="flex gap-4 pt-4">
            <Button size="lg" onClick={() => toast("Bienvenue sur le starter !")}>
              Commencer
            </Button>
            <Button variant="outline" size="lg">
              <ExternalLink className="mr-2 h-4 w-4" /> En savoir plus
            </Button>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Dashboard Grid Demo */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Formulaire */}
          <Card className="animate-slide-in" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle>Inscription</CardTitle>
              <CardDescription>Exemple de formulaire avec validation Zod.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="exemple@domaine.com" {...field} />
                        </FormControl>
                        <FormDescription>
                          Nous ne partagerons jamais votre email.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full">S'inscrire</Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Card 2: Composants Interactifs */}
          <Card className="animate-slide-in" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle>Interactivité</CardTitle>
              <CardDescription>Dialogues, Toasts et Sélecteurs.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label>Sélectionner une option</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir un framework" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="next">Next.js</SelectItem>
                    <SelectItem value="react">React</SelectItem>
                    <SelectItem value="vue">Vue</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary" className="w-full">Ouvrir une Modale</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Modale de confirmation</DialogTitle>
                    <DialogDescription>
                      Cette action est irréversible. Êtes-vous sûr de vouloir continuer ?
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="outline">Annuler</Button>
                    <Button>Confirmer</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          {/* Card 3: États et Alertes */}
          <Card className="animate-slide-in" style={{ animationDelay: "0.3s" }}>
            <CardHeader>
              <CardTitle>États & Feedbacks</CardTitle>
              <CardDescription>Skeleton loading et Alertes.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading ? (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-[80%]" />
                  <Skeleton className="h-20 w-full rounded-xl" />
                </div>
              ) : (
                <Alert className="bg-muted/50">
                  <Terminal className="h-4 w-4" />
                  <AlertTitle>Chargement terminé</AlertTitle>
                  <AlertDescription>
                    Les données ont été chargées avec succès. Visualisez les composants ci-dessus.
                  </AlertDescription>
                </Alert>
              )}
              
              {!loading && (
                <div className="rounded-md border p-4 flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                     <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Tout est prêt</h4>
                    <p className="text-sm text-muted-foreground">Le système est opérationnel.</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
