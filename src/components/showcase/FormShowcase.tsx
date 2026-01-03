"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function FormShowcase() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="h-full border-muted/40">
        <CardHeader>
          <CardTitle>Profil & Paramètres</CardTitle>
          <CardDescription>Exemple de formulaire complet avec validation visuelle.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" placeholder="exemple@domaine.com" type="email" />
            <p className="text-[0.8rem] text-muted-foreground">Nous ne partagerons jamais votre email.</p>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="bio">Biographie</Label>
            <Textarea id="bio" placeholder="Dites-nous en un peu plus sur vous..." />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Rôle</Label>
              <Select defaultValue="dev">
                <SelectTrigger>
                  <SelectValue placeholder="Selectionner un rôle" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dev">Développeur</SelectItem>
                  <SelectItem value="design">Designer</SelectItem>
                  <SelectItem value="pm">Product Manager</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Niveau d&apos;expérience</Label>
              <Slider defaultValue={[50]} max={100} step={1} className="py-4" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="h-full border-muted/40">
        <CardHeader>
          <CardTitle>Préférences</CardTitle>
          <CardDescription>Contrôles interactifs pour les options utilisateur.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
            <div className="space-y-0.5">
              <Label htmlFor="notifications">Notifications Push</Label>
              <p className="text-sm text-muted-foreground">Recevoir les alertes sur mobile</p>
            </div>
            <Switch id="notifications" defaultChecked />
          </div>

          <Separator />

          <div className="space-y-3">
             <Label>Type de compte</Label>
             <RadioGroup defaultValue="pro">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="free" id="r1" />
                <Label htmlFor="r1">Gratuit</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pro" id="r2" />
                <Label htmlFor="r2">Professionnel</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="ent" id="r3" />
                <Label htmlFor="r3">Entreprise</Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          <div className="flex items-start space-x-2">
            <Checkbox id="terms" />
            <div className="grid gap-1.5 leading-none">
              <Label htmlFor="terms" className="cursor-pointer">
                Accepter les conditions d&apos;utilisation
              </Label>
              <p className="text-sm text-muted-foreground">
                Vous acceptez notre politique de confidentialité.
              </p>
            </div>
          </div>
          
          <div className="pt-4 flex justify-center">
             <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border shadow-sm"
              />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
