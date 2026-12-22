"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "@/lib/products";

export type CartItem = Product & { quantity: number };
type CartContextType = { items: CartItem[]; add: (product: Product) => void; remove: (id: string) => void; setQuantity: (id: string, quantity: number) => void; clear: () => void; count: number; subtotal: number };
const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem("sow-cart") || "[]")); } catch {} }, []);
  useEffect(() => { localStorage.setItem("sow-cart", JSON.stringify(items)); }, [items]);
  const add = (product: Product) => setItems(current => {
    const existing = current.find(item => item.id === product.id);
    return existing ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, quantity: 1 }];
  });
  const remove = (id: string) => setItems(current => current.filter(item => item.id !== id));
  const setQuantity = (id: string, quantity: number) => setItems(current => current.map(item => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item));
  const subtotal = items.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);
  return <CartContext.Provider value={{ items, add, remove, setQuantity, clear: () => setItems([]), count: items.reduce((n, i) => n + i.quantity, 0), subtotal }}>{children}</CartContext.Provider>;
}
export function useCart() { const value = useContext(CartContext); if (!value) throw new Error("useCart must be used within CartProvider"); return value; }
