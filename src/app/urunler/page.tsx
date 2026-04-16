import * as React from "react";
import { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductFilter } from "@/components/products/ProductFilter";

export const metadata: Metadata = {
  title: "Koleksiyonlarımız | AltınVitrin",
  description: "En seçkin altın ve mücevher koleksiyonlarımızı inceleyin.",
};

interface UrunlerPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function UrunlerPage(props: UrunlerPageProps) {
  const searchParams = await props.searchParams;
  const categoryParam = searchParams?.kategori;
  
  // string olup olmadığını kontrol et ve filtrele
  const currentCategory = typeof categoryParam === 'string' ? categoryParam : "tumu";

  const displayedProducts = currentCategory === "tumu" 
    ? PRODUCTS 
    : PRODUCTS.filter((p) => p.category === currentCategory);

  return (
    <div className="flex-1 bg-background pt-8 pb-24">
      {/* Sayfa Başlığı */}
      <div className="bg-primary/5 py-12 mb-12 border-y border-border/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            Mücevher Koleksiyonu
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Her zevke ve bütçeye uygun, usta ellerden çıkmış özel tasarım altın ve mücevher modellerimiz.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Filtreler */}
        <ProductFilter />
        
        {/* Ürün Listesi */}
        <ProductGrid products={displayedProducts} emptyMessage="Seçtiğiniz kategoriye ait ürün bulunamadı. Lütfen başka bir kategori seçiniz." />
      </div>
    </div>
  );
}
