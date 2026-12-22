"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/components/CartProvider";

export default function Header() {
  const [open,setOpen]=useState(false); const {count}=useCart();
  return <header className="site-header"><div className="announcement">Thoughtful wellness · WhatsApp ordering</div>
    <nav className="nav-wrap" aria-label="Main navigation"><button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
      <Link href="/" className="brand" aria-label="Secret of a Woman home"><img src="/brand-mark.svg" alt="" className="brand-mark"/><span><b>SECRET</b><small>OF A WOMAN</small></span></Link>
      <div className={`nav-links ${open?"open":""}`}><Link href="/shop">Shop</Link><Link href="/about">About</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link></div>
      <Link href="/cart" className="cart-link" aria-label={`Shopping cart with ${count} items`}><ShoppingBag/><span>{count}</span></Link>
    </nav></header>;
}
