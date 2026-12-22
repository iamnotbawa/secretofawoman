import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
export const metadata={title:"Shop"};
export default function Shop(){return <div className="page"><p className="eyebrow">The collection</p><h1>Shop all products</h1><div className="notice">Some catalogue items are awaiting verified product information, confirmed pricing or stock before publication.</div><div className="product-grid" style={{marginTop:30}}>{products.map(p=><ProductCard key={p.id} product={p}/>)}</div></div>}
