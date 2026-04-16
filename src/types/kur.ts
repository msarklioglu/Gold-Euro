export type KurStatus = "up" | "down" | "flat";

export interface KurTickerItem {
  id: string;
  name: string;
  price: string;
  status: KurStatus;
}

export interface KurApiResponse {
  success: boolean;
  updatedAt: string;
  result: KurTickerItem[];
  message?: string;
}
