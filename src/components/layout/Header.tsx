import * as React from "react";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { Navbar } from "./Navbar";
import { Gem } from "lucide-react";
import { KurTicker } from "@/components/kur/KurTicker";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full flex flex-col">
      <KurTicker />
      <div className="w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center transition-colors group-hover:bg-primary/20">
            <Gem className="w-6 h-6 text-primary" />
          </div>
          <span className="font-playfair text-2xl font-bold tracking-tight text-foreground">
            Altın<span className="text-primary font-medium">Vitrin</span>
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <Navbar />
          <div className="hidden sm:block w-px h-6 bg-border" />
          <ThemeToggle />
        </div>
      </div>
      </div>
    </header>
  );
}
