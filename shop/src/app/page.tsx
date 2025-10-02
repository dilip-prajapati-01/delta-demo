import Link from "next/link";
import { listProducts } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export default function Home() {
  const products = listProducts();
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-semibold">Welcome to Shop</h1>
          <p className="text-foreground/70 mt-1">
            Discover our latest products and best sellers.
          </p>
        </div>
        <Link href="/products" className="underline">
          View all products
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.slice(0, 3).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
