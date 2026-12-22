import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function Home() {
  return <>
    <section className="hero"><div className="hero-copy"><p className="eyebrow">Natural wellness · For a healthier you</p><h1>Feel confident, beautiful & well.</h1><p>Discover carefully presented herbal essentials inspired by nature, with honest information and personal service through WhatsApp.</p><div className="hero-actions"><Link href="/shop" className="button button-dark">Explore the collection</Link><Link href="/about" className="button button-light">Our story</Link></div></div><div className="hero-art" role="img" aria-label="Secret of a Woman natural wellness collection"><div className="hero-art-badge"><strong>100% Natural</strong><span>Handmade · Effective</span></div></div></section>
    <section className="section"><div className="section-heading"><div><p className="eyebrow">Curated collection</p><h2>Wellness essentials</h2></div><Link href="/shop" className="button button-light">View all</Link></div><div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product}/>)}</div></section>
    <section className="values"><div className="values-inner"><h2>Made for your<br/>wellbeing.</h2><div className="value"><h3>Thoughtful</h3><p>Clear, honest product information before every purchase.</p></div><div className="value"><h3>Personal</h3><p>Every order is reviewed and confirmed directly with you.</p></div><div className="value"><h3>Natural</h3><p>A considered selection of wellness products rooted in herbal tradition.</p></div></div></section>
    <section className="whatsapp-banner"><div><h2>Questions before you order?</h2><p>Speak with our team directly on WhatsApp.</p></div><a className="button button-dark" href="https://wa.me/2347060540118" target="_blank" rel="noreferrer">Chat on WhatsApp</a></section>
  </>;
}
