"use client";

import { useEffect, useState } from "react";
import type { KurApiResponse, KurTickerItem } from "@/types/kur";

const API_PATH = "/api/kur";

export function useKurData(refreshInterval = 60000) {
  const [data, setData] = useState<KurTickerItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let timer: number | undefined;

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(API_PATH);

        if (!response.ok) {
          throw new Error("Kur verisi alınamadı");
        }

        const json = (await response.json()) as KurApiResponse;
        setData(Array.isArray(json.result) ? json.result : []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Bilinmeyen hata");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
    timer = window.setInterval(fetchData, refreshInterval);

    return () => {
      window.clearInterval(timer);
    };
  }, [refreshInterval]);

  return { data, loading, error };
}
