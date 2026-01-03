"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Loader2, Mail, Send, ThumbsUp, Trash2, Bold, Italic, Underline } from "lucide-react";

export function ButtonsShowcase() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4 rounded-lg border p-4 bg-card/50">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Badge variant="outline">Interactive</Badge>
          Boutons & Variantes
        </h3>
        <p className="text-sm text-muted-foreground">
          Les actions principales utilisent notre palette vibrante.
        </p>
        
        <div className="flex flex-wrap gap-3">
          <Button>Primary Action</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link Button</Button>
        </div>
        
        <div className="flex flex-wrap gap-3 items-center">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon">
            <Send className="h-4 w-4" />
          </Button>
          <Button size="icon" className="rounded-full">
            <Mail className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button disabled>Disabled</Button>
          <Button disabled>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Loading
          </Button>
          <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity border-0">
            Gradient Button
          </Button>
        </div>
      </div>

      <div className="space-y-4 rounded-lg border p-4 bg-card/50">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Badge variant="outline">Selection</Badge>
          Toggles & Badges
        </h3>
        <p className="text-sm text-muted-foreground">
          Pour les états binaires ou les sélections multiples.
        </p>
        
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Toggle aria-label="Toggle example">
              <ThumbsUp className="h-4 w-4 mr-2" />
              Like
            </Toggle>
            <Toggle variant="outline" aria-label="Toggle outline">
              Outline
            </Toggle>
          </div>

          <ToggleGroup type="multiple">
            <ToggleGroupItem value="bold" aria-label="Toggle bold">
              <Bold className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Toggle italic">
              <Italic className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="underline" aria-label="Toggle underline">
              <Underline className="h-4 w-4" />
            </ToggleGroupItem>
          </ToggleGroup>

          <div className="flex flex-wrap gap-2 pt-2">
            <Badge>Primary Badge</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Error</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-500 hover:to-purple-500 border-0">
              Custom Gradient
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
