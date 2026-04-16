import * as React from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export function BullionCollection() {
  const bullionProducts = PRODUCTS.filter((product) => product.category === "diger").slice(0, 6);

  if (bullionProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-4 text-foreground">Külçe Altın Koleksiyonu</h2>
            <p className="text-muted-foreground text-lg">
              Özenle seçilmiş külçe altın modellerimizi keşfedin. Portföyünüze değer katacak yatırım ürünleri burada.
            </p>
          </div>
          <Link href="/urunler" className={cn(buttonVariants({ variant: "ghost" }), "text-primary hover:text-primary hover:bg-primary/10")}> 
            Tüm Külçe Ürünleri Gör <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bullionProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
