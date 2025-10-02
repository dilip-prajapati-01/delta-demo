import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group rounded-lg border border-black/10 dark:border-white/10 overflow-hidden hover:shadow-lg transition-shadow bg-background"
    >
      <div className="relative aspect-square w-full">
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          priority={false}
        />
      </div>
      <div className="p-4 flex flex-col gap-1">
        <h3 className="font-medium text-base">{product.title}</h3>
        <p className="text-sm text-foreground/70 line-clamp-2">
          {product.description}
        </p>
        <div className="mt-2 font-semibold">${""}{product.price.toFixed(2)}</div>
      </div>
    </Link>
  );
}
