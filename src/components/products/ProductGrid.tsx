import * as React from "react";
import { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
}

export function ProductGrid({ 
  products, 
  emptyMessage = "Bu kategoride henüz ürün bulunmamaktadır." 
}: ProductGridProps) {
  
  if (products.length === 0) {
    return (
      <div className="w-full py-24 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
           {/* placeholder empty icon */}
           <span className="text-2xl opacity-50 block">✨</span>
        </div>
        <h3 className="text-xl font-medium text-foreground mb-2">Sonuç Bulunamadı</h3>
        <p className="text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
