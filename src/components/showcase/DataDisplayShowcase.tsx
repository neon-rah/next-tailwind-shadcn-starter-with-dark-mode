"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const invoices = [
  {
    invoice: "INV001",
    status: "Payé",
    method: "Carte Bancaire",
    amount: "250.00 €",
    statusVariant: "default",
  },
  {
    invoice: "INV002",
    status: "En attente",
    method: "PayPal",
    amount: "150.00 €",
    statusVariant: "secondary",
  },
  {
    invoice: "INV003",
    status: "Impayé",
    method: "Virement",
    amount: "350.00 €",
    statusVariant: "destructive",
  },
];

export function DataDisplayShowcase() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Cards & Avatars */}
      <div className="lg:col-span-1 space-y-6">
        <Card className="overflow-hidden">
          <CardHeader className="bg-muted/20">
            <CardTitle>Membres de l'équipe</CardTitle>
            <CardDescription>
              Vue d'ensemble des collaborateurs actifs.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
             <div className="flex items-center justify-between mb-4">
               <div className="flex -space-x-3">
                 <Avatar className="border-2 border-background">
                   <AvatarImage src="https://github.com/shadcn.png" />
                   <AvatarFallback>CN</AvatarFallback>
                 </Avatar>
                 <Avatar className="border-2 border-background">
                   <AvatarImage src="#" />
                   <AvatarFallback>JD</AvatarFallback>
                 </Avatar>
                 <Avatar className="border-2 border-background">
                    <AvatarImage src="#" />
                   <AvatarFallback>WK</AvatarFallback>
                 </Avatar>
                 <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-medium">
                   +4
                 </div>
               </div>
               <Badge variant="outline" className="ml-auto">Actifs</Badge>
             </div>
             <Separator className="my-4" />
             <div className="space-y-1">
               <h4 className="text-sm font-medium leading-none">Dernière activité</h4>
               <p className="text-xs text-muted-foreground">Il y a 2 minutes par @jdoe</p>
             </div>
          </CardContent>
        </Card>
        
        <div className="rounded-md border p-4">
            <h4 className="mb-4 text-sm font-medium leading-none">Historique (ScrollArea)</h4>
            <ScrollArea className="h-[200px] w-full rounded-md border p-4">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="text-sm pb-2 mb-2 border-b last:border-0">
                  Notification système #{i + 1} - Mise à jour reçue.
                </div>
              ))}
            </ScrollArea>
        </div>
      </div>

      {/* Accordion & Table */}
      <div className="lg:col-span-2 space-y-6">
        <Card>
           <CardHeader>
             <CardTitle>Factures récentes</CardTitle>
           </CardHeader>
           <CardContent>
             <Table>
              <TableCaption>Liste de vos dernières factures.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Facture</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Méthode</TableHead>
                  <TableHead className="text-right">Montant</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{invoice.invoice}</TableCell>
                    <TableCell>
                      <Badge variant={invoice.statusVariant as "default" | "secondary" | "destructive" | "outline"}>
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{invoice.method}</TableCell>
                    <TableCell className="text-right">{invoice.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
           </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Questions Fréquentes</CardTitle>
          </CardHeader>
          <CardContent>
             <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Est-ce accessible ?</AccordionTrigger>
                <AccordionContent>
                  Oui. Cela adhère au modèle WAI-ARIA.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Est-ce personnalisable ?</AccordionTrigger>
                <AccordionContent>
                  Oui. Vous pouvez modifier les styles via Tailwind CSS.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Supporte-t-il le mode sombre ?</AccordionTrigger>
                <AccordionContent>
                  Oui, le mode sombre est géré nativement via tailwind.config.ts.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
