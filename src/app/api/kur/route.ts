import { NextResponse } from "next/server";
import type { KurApiResponse, KurTickerItem } from "@/types/kur";

const COLLECT_API_URL = process.env.GOLD_API_URL ?? "https://api.collectapi.com/economy";
const COLLECT_API_KEY = process.env.GOLD_API_KEY;

function buildHeaders() {
  return {
    authorization: `apikey ${COLLECT_API_KEY}`,
    "content-type": "application/json",
  };
}

function formatPrice(value: unknown, defaultSuffix = "₺"): string | null {
  if (value === null || value === undefined) {
    return null;
  }

  const normalized = String(value).trim();
  if (/^[\d.,]+$/.test(normalized)) {
    const numberValue = Number(normalized.replace(/,/g, "."));
    if (Number.isFinite(numberValue)) {
      return `${numberValue.toLocaleString("tr-TR", { maximumFractionDigits: 2 })}${defaultSuffix}`;
    }
  }

  return normalized;
}

function createTickerItem(
  id: string,
  name: string,
  price: string,
  status: KurTickerItem["status"] = "flat"
): KurTickerItem {
  return { id, name, price, status };
}

async function fetchJson<T>(url: string): Promise<T | null> {
  const response = await fetch(url, { headers: buildHeaders() });
  if (!response.ok) {
    return null;
  }

  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function findItemByKeywords(items: unknown[], keywords: RegExp[]) {
  return items.find((item) => {
    if (typeof item !== "object" || item === null) {
      return false;
    }

    const candidate = String(
      (item as Record<string, unknown>).name ??
        (item as Record<string, unknown>).title ??
        (item as Record<string, unknown>).key ??
        ""
    ).toLowerCase();

    return keywords.some((keyword) => keyword.test(candidate));
  });
}

function extractTryRate(result: unknown): string | null {
  if (!result || typeof result !== "object") {
    return null;
  }

  const data = (result as Record<string, unknown>).data;
  if (!Array.isArray(data)) {
    return null;
  }

  const tryItem = data.find((item) => {
    if (typeof item !== "object" || item === null) {
      return false;
    }

    const itemCode = String((item as Record<string, unknown>).code ?? "");
    const itemName = String((item as Record<string, unknown>).name ?? "").toLowerCase();

    return itemCode.toUpperCase() === "TRY" || itemName.includes("turk") || itemName.includes("türk");
  });

  if (!tryItem || typeof tryItem !== "object") {
    return null;
  }

  const calculatedStr = (tryItem as Record<string, unknown>).calculatedstr ??
    (tryItem as Record<string, unknown>).rate ??
    (tryItem as Record<string, unknown>).calculated;

  return formatPrice(calculatedStr, "₺");
}

function extractGoldPrice(item: unknown): string | null {
  if (typeof item !== "object" || item === null) {
    return null;
  }

  const entry = item as Record<string, unknown>;
  const value =
    entry.price ??
    entry.current ??
    entry.buy ??
    entry.selling ??
    entry.sell ??
    entry.calculatedstr ??
    entry.value ??
    entry.rate;

  return formatPrice(value, String(entry.unit ?? "₺"));
}

function getFallbackTickerItems(): KurTickerItem[] {
  return [
    createTickerItem("gram-altin", "Gram Altın", "2.450₺", "up"),
    createTickerItem("ceyrek-altin", "Çeyrek Altın", "4.150₺", "up"),
    createTickerItem("yarim-altin", "Yarım Altın", "8.300₺", "down"),
    createTickerItem("tam-altin", "Tam Altın", "16.550₺", "up"),
    createTickerItem("cumhuriyet-altin", "Cumhuriyet Altını", "16.900₺", "up"),
    createTickerItem("usd-try", "USD/TRY", "32.15₺", "flat"),
    createTickerItem("eur-try", "EUR/TRY", "34.80₺", "up"),
    createTickerItem("ons-altin", "Ons Altın", "$2.340", "down"),
  ];
}

export async function GET() {
  const hasValidKey = Boolean(COLLECT_API_KEY && COLLECT_API_KEY.trim() !== "" && COLLECT_API_KEY !== "replace_with_your_collectapi_key");

  if (!hasValidKey) {
    return NextResponse.json(
      {
        success: true,
        updatedAt: new Date().toISOString(),
        result: getFallbackTickerItems(),
        message: "GOLD_API_KEY bulunamadı veya geçerli değil. Geçici olarak demo verisi sağlanıyor.",
      },
      { status: 200 }
    );
  }

  const [goldResponse, usdResponse, eurResponse] = await Promise.all([
    fetchJson<{ success: boolean; result: unknown }>(`${COLLECT_API_URL}/goldPrice`),
    fetchJson<{ success: boolean; result: unknown }>(`${COLLECT_API_URL}/currencyToAll?base=USD&int=1`),
    fetchJson<{ success: boolean; result: unknown }>(`${COLLECT_API_URL}/currencyToAll?base=EUR&int=1`),
  ]);

  const items: KurTickerItem[] = [];
  const goldRaw = Array.isArray(goldResponse?.result) ? goldResponse.result : [];

  const gramItem = findItemByKeywords(goldRaw, [/gram/i, /gram alt/i]);
  const ceyrekItem = findItemByKeywords(goldRaw, [/çeyrek/i, /ceyrek/i]);
  const yarimItem = findItemByKeywords(goldRaw, [/yar[ıi]m/i]);
  const tamItem = findItemByKeywords(goldRaw, [/tam alt/i, /tam/i]);
  const cumhuriyetItem = findItemByKeywords(goldRaw, [/cumhuriyet/i]);
  const onsItem = findItemByKeywords(goldRaw, [/ons/i]);

  if (gramItem) {
    const price = extractGoldPrice(gramItem);
    if (price) items.push(createTickerItem("gram-altin", "Gram Altın", price, "flat"));
  }

  if (ceyrekItem) {
    const price = extractGoldPrice(ceyrekItem);
    if (price) items.push(createTickerItem("ceyrek-altin", "Çeyrek Altın", price, "flat"));
  }

  if (yarimItem) {
    const price = extractGoldPrice(yarimItem);
    if (price) items.push(createTickerItem("yarim-altin", "Yarım Altın", price, "flat"));
  }

  if (tamItem) {
    const price = extractGoldPrice(tamItem);
    if (price) items.push(createTickerItem("tam-altin", "Tam Altın", price, "flat"));
  }

  if (cumhuriyetItem) {
    const price = extractGoldPrice(cumhuriyetItem);
    if (price) items.push(createTickerItem("cumhuriyet-altin", "Cumhuriyet Altını", price, "flat"));
  }

  if (onsItem) {
    const price = extractGoldPrice(onsItem);
    if (price) items.push(createTickerItem("ons-altin", "Ons Altın", price, "flat"));
  }

  const usdTryPrice = extractTryRate(usdResponse?.result);
  const eurTryPrice = extractTryRate(eurResponse?.result);

  if (usdTryPrice) {
    items.push(createTickerItem("usd-try", "USD/TRY", usdTryPrice, "flat"));
  }

  if (eurTryPrice) {
    items.push(createTickerItem("eur-try", "EUR/TRY", eurTryPrice, "flat"));
  }

  if (items.length === 0) {
    return NextResponse.json(
      {
        success: true,
        updatedAt: new Date().toISOString(),
        result: getFallbackTickerItems(),
        message: "Canlı kur verisi alınamadı. Geçici olarak demo verisi sağlanıyor.",
      },
      { status: 200 }
    );
  }

  const response: KurApiResponse = {
    success: true,
    updatedAt: new Date().toISOString(),
    result: items.slice(0, 8),
  };

  return NextResponse.json(response, { status: 200 });
}
