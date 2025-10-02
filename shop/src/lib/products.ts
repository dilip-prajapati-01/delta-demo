export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number; // in major currency units
  imageUrl: string;
  category: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "classic-sneakers",
    title: "Classic Sneakers",
    description:
      "Timeless low-top sneakers with breathable canvas upper and cushioned sole.",
    price: 79.99,
    imageUrl: "https://picsum.photos/seed/sneakers/800/800",
    category: "Shoes",
  },
  {
    id: "p2",
    slug: "leather-backpack",
    title: "Leather Backpack",
    description:
      "Full‑grain leather backpack with padded laptop sleeve and hidden pocket.",
    price: 149.0,
    imageUrl: "https://picsum.photos/seed/backpack/800/800",
    category: "Bags",
  },
  {
    id: "p3",
    slug: "wireless-headphones",
    title: "Wireless Headphones",
    description:
      "Over‑ear Bluetooth headphones with active noise cancellation and 30‑hour battery.",
    price: 199.99,
    imageUrl: "https://picsum.photos/seed/headphones/800/800",
    category: "Electronics",
  },
  {
    id: "p4",
    slug: "smartwatch-pro",
    title: "Smartwatch Pro",
    description:
      "AMOLED display, multi‑day battery, health tracking, and waterproof design.",
    price: 229.0,
    imageUrl: "https://picsum.photos/seed/smartwatch/800/800",
    category: "Wearables",
  },
];

export function listProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
