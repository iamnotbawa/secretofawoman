import Link from "next/link";

export default function Footer() {
  return <footer><div className="footer-grid">  <div><div className="footer-brand"><img src="/brand-mark.svg" alt="Secret of a Woman"/><span>SECRET <small>OF A WOMAN</small></span></div><p>Thoughtfully curated herbal wellness products. Your wellbeing, with care.</p></div>
    <div><h4>Explore</h4><Link href="/shop">Shop all</Link><Link href="/about">Our story</Link><Link href="/faq">FAQs</Link></div>
    <div><h4>Care</h4><Link href="/shipping">Shipping & delivery</Link><Link href="/returns">Returns & refunds</Link><Link href="/contact">Contact us</Link></div>
    <div><h4>Legal</h4><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
    <div className="footer-bottom"><span>© 2026 Secret of a Woman</span><span>Nigeria · WhatsApp: 07060540118</span></div>
  </footer>;
}
