import React from "react";
import { cn } from "@/lib/utils";
import { Terminal, Palette, Layout, BookOpen } from "lucide-react";

const navItems = [
  {
    title: "Commencer",
    items: [
      { title: "Installation", href: "#installation", icon: <Terminal className="w-4 h-4 mr-2 text-primary" /> },
    ],
  },
  {
    title: "Design System",
    items: [
      { title: "Couleurs", href: "#colors", icon: <Palette className="w-4 h-4 mr-2 text-secondary-500" /> },
    ],
  },
  {
    title: "Composants",
    items: [
      { title: "Bibliothèque", href: "#components", icon: <Layout className="w-4 h-4 mr-2 text-accent-500" /> },
    ],
  },
];

export function DocsSidebar({ className }: { className?: string }) {
  return (
    <aside className={cn("fixed top-16 z-30 hidden w-full shrink-0 border-r md:sticky md:block md:w-[240px] lg:w-[280px] h-[calc(100vh-4rem)] overflow-y-auto bg-background/50 backdrop-blur", className)}>
      <div className="py-6 pr-6 pl-4 h-full">
        <div className="mb-6 flex items-center gap-2 font-semibold">
          <BookOpen className="w-5 h-5 text-primary" />
          <span>Documentation</span>
        </div>
        
        <div className="space-y-6">
          {navItems.map((group) => (
            <div key={group.title} className="flex flex-col gap-1">
              <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold uppercase text-muted-foreground">
                {group.title}
              </h4>
              {group.items.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="flex items-center group w-full justify-start rounded-md px-2 py-1.5 text-sm hover:underline hover:bg-muted text-muted-foreground hover:text-foreground"
                >
                  {item.icon}
                  {item.title}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
