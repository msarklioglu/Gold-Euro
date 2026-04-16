"use client";

import * as React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useKurData } from "@/hooks/useKurData";
import type { KurTickerItem } from "@/types/kur";

const FALLBACK_DATA: KurTickerItem[] = [
  { id: "gram-altin", name: "Gram Altın", price: "2.450₺", status: "up" },
  { id: "ceyrek-altin", name: "Çeyrek Altın", price: "4.150₺", status: "up" },
  { id: "yarim-altin", name: "Yarım Altın", price: "8.300₺", status: "down" },
  { id: "tam-altin", name: "Tam Altın", price: "16.550₺", status: "up" },
  { id: "cumhuriyet-altin", name: "Cumhuriyet Altını", price: "16.900₺", status: "up" },
  { id: "usd-try", name: "USD/TRY", price: "32.15₺", status: "flat" },
  { id: "eur-try", name: "EUR/TRY", price: "34.80₺", status: "up" },
  { id: "ons-altin", name: "Ons Altın", price: "$2.340", status: "down" },
];

export function KurTicker() {
  const { data, error } = useKurData();
  const tickerItems = data.length > 0 ? data : FALLBACK_DATA;
  const showError = Boolean(error && data.length === 0);

  return (
    <div className="w-full bg-muted/50 border-b border-border py-2 overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col gap-2">
        {showError ? (
          <div className="text-xs text-rose-500 font-medium">
            Canlı kur verisi alınamadı. Lütfen daha sonra tekrar deneyin.
          </div>
        ) : null}

        <div className="overflow-hidden whitespace-nowrap">
          <div className="animate-marquee flex gap-8 px-4 items-center min-w-max">
            {tickerItems.map((item) => (
              <div key={item.id} className="flex items-center gap-2 font-mono text-sm">
                <span className="text-muted-foreground font-sans font-medium">{item.name}</span>
                <span className="font-bold text-foreground">{item.price}</span>
                {item.status === "up" && <TrendingUp className="w-4 h-4 text-emerald-500" />}
                {item.status === "down" && <TrendingDown className="w-4 h-4 text-rose-500" />}
                {item.status === "flat" && <Minus className="w-4 h-4 text-muted-foreground" />}
              </div>
            ))}
            {tickerItems.map((item) => (
              <div key={`repeat-${item.id}`} className="flex items-center gap-2 font-mono text-sm">
                <span className="text-muted-foreground font-sans font-medium">{item.name}</span>
                <span className="font-bold text-foreground">{item.price}</span>
                {item.status === "up" && <TrendingUp className="w-4 h-4 text-emerald-500" />}
                {item.status === "down" && <TrendingDown className="w-4 h-4 text-rose-500" />}
                {item.status === "flat" && <Minus className="w-4 h-4 text-muted-foreground" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
