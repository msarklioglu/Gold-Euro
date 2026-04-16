export type ProductCategory =
  | "bilezik"
  | "kulce-altin"
  | "gumus-kulce";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  detailedDescription?: string;
  images: string[];
  material: string;
  weight?: string;
  karat?: string;
  isFeatured: boolean;
  tags?: string[];
  createdAt: string;
}
