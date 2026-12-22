import { notFound } from "next/navigation";
import { products, formatNaira } from "@/lib/products";
import AddToCart from "@/components/AddToCart";
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=products.find(x=>x.slug===slug);if(!p)return notFound();return <div className="page"><div className="product-detail"><div className="detail-image"><img src={p.image} alt={`${p.name} packaging mockup`} /></div><div className="detail-info"><p className="eyebrow">{p.category}</p><h1>{p.name}</h1><p className="price">{formatNaira(p.price)}</p><p>{p.description}</p><div className="notice">Product information and medical claims must be verified by the owner before publication. This item is not currently available for purchase.</div><div style={{marginTop:20}}><AddToCart product={p}/></div></div></div></div>}
