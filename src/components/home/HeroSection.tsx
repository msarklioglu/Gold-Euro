import * as React from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background Decorators */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl rounded-full mix-blend-multiply dark:mix-blend-lighten pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl mix-blend-multiply dark:mix-blend-lighten pointer-events-none" />

      <div className="container relative z-10 px-4 py-24 md:py-32 lg:py-40 mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-8">
          <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
          Yeni Sezon Koleksiyonu
        </div>
        
        <h1 className="max-w-4xl text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight font-playfair text-foreground mb-6">
          Zarafetin ve Işıltının <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">Zamana Meydan Okuyan</span> Yüzü
        </h1>
        
        <p className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
          En özel günleriniz için özenle tasarlanmış, birinci sınıf işçilikle üretilen altın ve mücevher koleksiyonlarımızı keşfedin.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
          <Link href="/urunler" className={cn(buttonVariants({ size: "lg" }), "h-14 px-8 text-base shadow-xl shadow-primary/20 hover:text-white")}>
              Koleksiyonu Keşfet
              <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          <Link href="/iletisim" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-14 px-8 text-base border-primary/20 hover:bg-primary/5 hover:text-foreground")}>
              Mağazamızı Ziyaret Edin
          </Link>
        </div>
      </div>
    </section>
  );
}
