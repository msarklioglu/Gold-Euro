import { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { ProductDetail } from "@/components/products/ProductDetail";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(
  props: ProductPageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const params = await props.params;
  const product = PRODUCTS.find((p) => p.slug === params.slug);

  if (!product) {
    return {
      title: "Ürün Bulunamadı | AltınVitrin",
    };
  }

  return {
    title: `${product.name} | AltınVitrin`,
    description: product.description,
    openGraph: {
      images: [product.images[0]],
    },
  };
}

// Generate static params for pre-rendering
export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage(props: ProductPageProps) {
  const params = await props.params;
  const product = PRODUCTS.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-background min-h-screen">
      <ProductDetail product={product} />
    </div>
  );
}
