import Image from "next/image";
import { getProductBySlug } from "@/lib/products";
import Link from "next/link";

export function generateStaticParams() {
  return [
    { slug: "classic-sneakers" },
    { slug: "leather-backpack" },
    { slug: "wireless-headphones" },
    { slug: "smartwatch-pro" },
  ];
}

export default function ProductDetail({
  params,
}: {
  params: { slug: string };
}) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-10">
        <p>Product not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="relative aspect-square w-full">
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover rounded-lg"
        />
      </div>
      <div>
        <h1 className="text-3xl font-semibold">{product.title}</h1>
        <div className="mt-2 text-xl font-semibold">${""}{product.price.toFixed(2)}</div>
        <p className="mt-4 text-foreground/80">{product.description}</p>
        <div className="mt-6 flex gap-3">
          <button className="h-11 px-5 rounded-md bg-foreground text-background font-medium">
            Add to cart
          </button>
          <Link
            href="/products"
            className="h-11 px-5 rounded-md border border-foreground/20 flex items-center"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
