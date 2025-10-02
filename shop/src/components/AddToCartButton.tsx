"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/products";

export function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <button
      onClick={() => add(product, 1)}
      className="h-11 px-5 rounded-md bg-foreground text-background font-medium"
    >
      Add to cart
    </button>
  );
}
