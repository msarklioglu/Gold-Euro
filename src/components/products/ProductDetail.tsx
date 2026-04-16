import * as React from "react";
import Link from "next/link";
import { Product } from "@/types/product";
import { ProductGallery } from "./ProductGallery";
import { CATEGORIES, CONTACT_INFO } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MessageSquare, ArrowLeft, Info, HelpCircle } from "lucide-react";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const categoryName = CATEGORIES.find(c => c.id === product.category)?.name || product.category;

  const getWhatsAppLink = () => {
    const siteUrl = "https://altinvitrin.com";
    const message = `Merhaba, AltınVitrin web sitenizden "${product.name}" ürünü hakkında fiyat ve detaylı bilgi almak istiyorum. (Ürün Linki: ${siteUrl}/urunler/${product.slug})`;
    return `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Geri Dön / Breadcrumb */}
      <Link 
        href="/urunler" 
        className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Tüm Ürünlere Dön
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Sol Kolon: Görseller */}
        <div>
          <ProductGallery images={product.images} altPrefix={product.name} />
        </div>

        {/* Sağ Kolon: Detaylar */}
        <div className="flex flex-col">
          <div className="mb-6">
            <span className="text-sm font-medium tracking-wider text-primary uppercase mb-2 block">
              {categoryName}
            </span>
            <h1 className="text-3xl md:text-4xl font-playfair font-bold text-foreground mb-4 leading-tight">
              {product.name}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="h-px w-full bg-border/50 my-6" />

          {/* Özellikler */}
          <div className="space-y-4 mb-8">
            <h3 className="font-semibold text-foreground flex items-center">
              <Info className="w-5 h-5 mr-2 text-primary" />
              Ürün Detayları
            </h3>
            
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4 text-sm">
              <div className="flex flex-col py-2 border-b border-border/50">
                <dt className="text-muted-foreground mb-1">Materyal</dt>
                <dd className="font-medium text-foreground">{product.material}</dd>
              </div>
              
              {product.karat && (
                <div className="flex flex-col py-2 border-b border-border/50">
                  <dt className="text-muted-foreground mb-1">Ayar</dt>
                  <dd className="font-medium text-foreground">{product.karat}</dd>
                </div>
              )}
              
              {product.weight && (
                <div className="flex flex-col py-2 border-b border-border/50">
                  <dt className="text-muted-foreground mb-1">Tahmini Ağırlık</dt>
                  <dd className="font-medium text-foreground">{product.weight}</dd>
                </div>
              )}
              
              <div className="flex flex-col py-2 border-b border-border/50">
                <dt className="text-muted-foreground mb-1">Kategori</dt>
                <dd className="font-medium text-foreground">{categoryName}</dd>
              </div>
            </dl>
          </div>

          {/* Uzun Açıklama */}
          {product.detailedDescription && (
             <div className="prose prose-sm dark:prose-invert mb-8 text-muted-foreground">
               <p>{product.detailedDescription}</p>
             </div>
          )}

          {/* Etiketler */}
          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-10">
              {product.tags.map(tag => (
                <Badge key={tag} variant="secondary" className="bg-muted/50 hover:bg-muted font-normal text-muted-foreground">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Fiyat Yok Uyarısı ve CTA */}
          <div className="mt-auto bg-muted/40 p-6 rounded-2xl border border-primary/10 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
             
             <div className="flex items-start gap-3 mb-6 relative z-10">
               <HelpCircle className="w-6 h-6 text-primary shrink-0 mt-0.5" />
               <p className="text-sm text-foreground leading-relaxed">
                 Anlık piyasa dalgalanmaları nedeniyle web sitemizde fiyat bilgisi paylaşılmamaktadır. Bu ürünle ilgileniyorsanız uzman ekibimizden doğrudan bilgi alabilirsiniz.
               </p>
             </div>
             
             <Link href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants(), "w-full sm:w-auto h-12 px-8 text-base bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-[#25D366]/20 relative z-10")}>
                 <MessageSquare className="w-5 h-5 mr-2" />
                 Fiyat Sor ve Bilgi Al
             </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
