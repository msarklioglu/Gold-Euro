"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const PLACEHOLDER_IMAGE = "/images/products/22 Ayar Kalemli Ajda 8 gr Altın Bilezik.jpeg";

interface ProductGalleryProps {
  images: string[];
  altPrefix: string;
}

export function ProductGallery({ images, altPrefix }: ProductGalleryProps) {
  const [mainImage, setMainImage] = React.useState(images[0]);
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({});

  const visibleMainImage = failedImages[mainImage] ? PLACEHOLDER_IMAGE : mainImage;

  function handleImageError(source: string) {
    setFailedImages((prev) => ({ ...prev, [source]: true }));
  }

  if (!images || images.length === 0) {
    return (
      <div className="w-full aspect-square bg-muted flex items-center justify-center rounded-2xl border border-border/50">
        <span className="text-muted-foreground">Görsel Yok</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative w-full aspect-[4/5] sm:aspect-square bg-muted rounded-2xl overflow-hidden border border-border/50">
        <Image
          src={visibleMainImage}
          alt={`${altPrefix} Ana Görsel`}
          fill
          priority
          onError={() => handleImageError(mainImage)}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-all duration-300"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-muted-foreground/20 scrollbar-track-transparent">
          {images.map((image, i) => {
            const hasFailed = failedImages[image];
            return (
              <button
                key={i}
                onClick={() => setMainImage(image)}
                className={cn(
                  "relative w-20 h-20 sm:w-24 sm:h-24 rounded-bl flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200",
                  mainImage === image
                    ? "border-primary shadow-sm"
                    : "border-transparent opacity-70 hover:opacity-100 bg-muted"
                )}
              >
                <Image
                  src={hasFailed ? PLACEHOLDER_IMAGE : image}
                  alt={`${altPrefix} ${i + 1}. Görsel`}
                  fill
                  onError={() => handleImageError(image)}
                  sizes="96px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
