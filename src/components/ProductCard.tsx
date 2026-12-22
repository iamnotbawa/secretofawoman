import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatNaira } from "@/lib/products";
import AddToCart from "@/components/AddToCart";

export default function ProductCard({ product }: { product: Product }) {
  return <article className="product-card">
    <Link href={`/shop/${product.slug}`} className="product-image" aria-label={`View ${product.name}`}>
      <img src={product.image} alt={`${product.name} packaging mockup`} />
      {product.review_required && <span className="review-badge">Review needed</span>}
    </Link>
    <div className="product-info">
      <p className="eyebrow">{product.category}</p>
      <h3><Link href={`/shop/${product.slug}`}>{product.name}</Link></h3>
      <p className="price">{formatNaira(product.price)}</p>
      <AddToCart product={product} />
    </div>
  </article>;
}
