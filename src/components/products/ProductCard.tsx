"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

const PLACEHOLDER_IMAGE = "/images/products/22 Ayar Kalemli Ajda 8 gr Altın Bilezik.jpeg";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [imageSrc, setImageSrc] = React.useState(product.images[0] ?? PLACEHOLDER_IMAGE);
  const categoryName = CATEGORIES.find((c) => c.id === product.category)?.name || product.category;

  return (
    <Link href={`/urunler/${product.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-muted/20 border border-border/50 hover:border-primary/30 transition-all duration-300">
        
        {/* Görsel Alanı */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted/50">
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            onError={() => setImageSrc(PLACEHOLDER_IMAGE)}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <div className="flex items-center justify-between text-white border-b border-white/20 pb-2">
              <span className="text-sm font-medium tracking-wide">Detayları İncele</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Bilgi Alanı */}
        <div className="p-5">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-medium tracking-wider text-primary uppercase">
              {categoryName}
            </span>
            {product.karat && (
              <Badge variant="outline" className="text-[10px] uppercase font-normal border-border">
                {product.karat}
              </Badge>
            )}
          </div>
          <h3 className="font-playfair text-xl font-medium text-foreground leading-tight group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
