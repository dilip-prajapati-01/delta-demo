"use client";

import { createContext, useContext, useMemo, useReducer } from "react";
import { Product } from "@/lib/products";

export type CartItem = {
  productId: string;
  quantity: number;
  priceAtAdd: number;
  title: string;
  slug: string;
  imageUrl: string;
};

type CartState = {
  items: CartItem[];
};

type Action =
  | { type: "ADD"; product: Product; quantity?: number }
  | { type: "REMOVE"; productId: string }
  | { type: "SET_QTY"; productId: string; quantity: number }
  | { type: "CLEAR" };

function cartReducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "ADD": {
      const quantityToAdd = action.quantity ?? 1;
      const existing = state.items.find((i) => i.productId === action.product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.productId === action.product.id
              ? { ...i, quantity: i.quantity + quantityToAdd }
              : i
          ),
        };
      }
      return {
        items: [
          ...state.items,
          {
            productId: action.product.id,
            quantity: quantityToAdd,
            priceAtAdd: action.product.price,
            title: action.product.title,
            slug: action.product.slug,
            imageUrl: action.product.imageUrl,
          },
        ],
      };
    }
    case "REMOVE": {
      return { items: state.items.filter((i) => i.productId !== action.productId) };
    }
    case "SET_QTY": {
      return {
        items: state.items
          .map((i) =>
            i.productId === action.productId ? { ...i, quantity: action.quantity } : i
          )
          .filter((i) => i.quantity > 0),
      };
    }
    case "CLEAR": {
      return { items: [] };
    }
    default:
      return state;
  }
}

function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.priceAtAdd * i.quantity, 0);
}

export function useCartTotals(items: CartItem[]) {
  return useMemo(() => {
    const subtotal = calculateSubtotal(items);
    const shipping = subtotal > 0 ? 9.99 : 0;
    const tax = subtotal * 0.07;
    const total = subtotal + shipping + tax;
    return { subtotal, shipping, tax, total };
  }, [items]);
}

const CartContext = createContext<{
  state: CartState;
  add: (product: Product, quantity?: number) => void;
  remove: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
} | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const value = useMemo(
    () => ({
      state,
      add: (product: Product, quantity?: number) =>
        dispatch({ type: "ADD", product, quantity }),
      remove: (productId: string) => dispatch({ type: "REMOVE", productId }),
      setQuantity: (productId: string, quantity: number) =>
        dispatch({ type: "SET_QTY", productId, quantity }),
      clear: () => dispatch({ type: "CLEAR" }),
    }),
    [state]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
