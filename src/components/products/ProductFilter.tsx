"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { CATEGORIES } from "@/lib/constants";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export function ProductFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("kategori") || "tumu";

  const handleCategoryChange = (categoryId: string) => {
    if (categoryId === "tumu") {
      router.push("/urunler");
    } else {
      router.push(`/urunler?kategori=${categoryId}`);
    }
  };

  return (
    <div className="w-full pb-6 border-b border-border/50 mb-10">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-2 md:space-x-4 p-1">
          <button
            onClick={() => handleCategoryChange("tumu")}
            className={cn(
              "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
              currentCategory === "tumu"
                ? "bg-foreground text-background shadow-md shadow-primary/20"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            )}
          >
            Tüm Ürünler
          </button>
          
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                currentCategory === category.id
                  ? "bg-foreground text-background shadow-md shadow-primary/20"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              )}
            >
              {category.name}
            </button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </div>
  );
}
