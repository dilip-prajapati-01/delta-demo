import { listProducts } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const metadata = {
  title: "Products",
};

export default function ProductsPage() {
  const products = listProducts();
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold mb-6">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
