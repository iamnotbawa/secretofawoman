"use client";
import { useCart } from "@/components/CartProvider";
import type { Product } from "@/lib/products";

export default function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const disabled = product.price == null || product.published === false;
  return <button className="button button-dark" disabled={disabled} onClick={() => add(product)}>{disabled ? "Awaiting review" : "Add to cart"}</button>;
}
