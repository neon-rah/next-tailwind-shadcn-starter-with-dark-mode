"use client";

import React from "react";
import { Box, Mail, Phone, MapPin, Github, Linkedin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { personalInfo } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t bg-background/50 backdrop-blur pt-12 pb-8">
      <div className="container mx-auto px-4">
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
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-md hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-all"
                asChild
              >
                <a href={personalInfo.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-md hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-all"
                asChild
              >
                <a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-md hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-all"
                asChild
              >
                <a
                  href={`https://wa.me/${personalInfo.social.whatsapp.replace(/\s+/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                >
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
            <p className="text-xs text-muted-foreground mt-2">{personalInfo.title.fr}</p>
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
  );
}
