"use client";

import React, { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Box,
  Terminal,
  BookOpen,
  Copy,
  Check,
  Github,
  Palette,
  Layers,
  Zap,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { PROJECT_REPOSITORY } from "@/lib/constants";

const COMMANDS = [
  { label: "# Clone the repo", cmd: "git clone https://github.com/neon-rah/next-tailwind-shadcn-starter-with-dark-mode.git my-app" },
  { label: "# Install dependencies", cmd: "cd my-app && pnpm install" },
  { label: "# Start the dev server", cmd: "pnpm dev" },
];

const FEATURES = [
  { icon: Zap, color: "text-yellow-500", bg: "bg-yellow-500/10", title: "Next.js 16", desc: "Architecture App Router avec Turbopack pour des performances maximales." },
  { icon: Palette, color: "text-violet-500", bg: "bg-violet-500/10", title: "Tailwind CSS v4", desc: "Variables natives OKLCH, couleurs sémantiques et design tokens intelligents." },
  { icon: Layers, color: "text-cyan-500", bg: "bg-cyan-500/10", title: "shadcn/ui", desc: "Plus de 40 composants accessibles, personnalisables et prêts à l'emploi." },
];

export default function StarterHomePage() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    toast.success("Copié !");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      {/* HEADER */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-tr from-primary to-secondary shadow-md shadow-primary/20">
              <Box className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-base tracking-tight">Neon Starter</span>
            <Badge variant="outline" className="hidden sm:inline-flex text-[10px] h-5 px-1.5 rounded-md font-mono">v1.0</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/docs">
                <BookOpen className="h-4 w-4 mr-1.5" />
                Docs
              </Link>
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
              <a href={PROJECT_REPOSITORY} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
              </a>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-16 md:py-24 max-w-3xl">

        {/* HERO */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            <Zap className="h-3 w-3" />
            Next.js 16 · Tailwind v4 · shadcn/ui
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Votre prochain projet
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              commence ici.
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Un starter moderne, accessible et entièrement typé. Configuré et prêt à l&apos;emploi.
            Modifiez <code className="bg-muted rounded px-1 py-0.5 text-sm font-mono">src/app/page.tsx</code> pour commencer.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button size="lg" className="gap-2 h-11 px-6 shadow-lg shadow-primary/20" asChild>
              <Link href="/docs">
                <BookOpen className="h-4 w-4" />
                Voir la documentation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="gap-2 h-11 px-6" asChild>
              <a href={PROJECT_REPOSITORY} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </Button>
          </div>
        </div>

        <Separator className="opacity-40 mb-14" />

        {/* FEATURES */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
          {FEATURES.map(({ icon: Icon, color, bg, title, desc }) => (
            <Card key={title} className="p-5 hover:shadow-md transition-shadow">
              <div className={`h-10 w-10 rounded-lg ${bg} flex items-center justify-center mb-3`}>
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
              <h3 className="font-semibold text-sm mb-1">{title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
            </Card>
          ))}
        </div>

        <Separator className="opacity-40 mb-14" />

        {/* INSTALL */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-6">
            <Terminal className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold tracking-tight">Installation rapide</h2>
          </div>

          <div className="rounded-xl overflow-hidden border border-neutral-800 bg-neutral-950 font-mono text-sm">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-neutral-800 bg-neutral-900">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs text-neutral-500 ml-2">Terminal</span>
            </div>
            <div className="p-4 space-y-3">
              {COMMANDS.map(({ label, cmd }, i) => (
                <div key={i} className="group">
                  <p className="text-neutral-500 text-xs mb-1">{label}</p>
                  <div className="flex items-center justify-between gap-3 rounded-md p-2 hover:bg-neutral-900 transition-colors">
                    <span className="text-green-400 text-xs truncate min-w-0">$ {cmd}</span>
                    <button
                      onClick={() => copy(cmd, i)}
                      className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-neutral-500 hover:text-white"
                    >
                      {copiedIndex === i
                        ? <Check className="h-3.5 w-3.5 text-green-500" />
                        : <Copy className="h-3.5 w-3.5" />
                      }
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t py-6">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Box className="h-4 w-4 text-primary" />
            <span>Neon Starter</span>
          </div>
          <p className="text-xs">
            Fait avec ❤️ — consulte la <Link href="/docs" className="underline underline-offset-2 hover:text-foreground transition-colors">documentation complète</Link> pour en savoir plus.
          </p>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}