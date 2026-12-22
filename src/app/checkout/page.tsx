"use client";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { formatNaira } from "@/lib/products";

export default function CheckoutPage() {
  const c = useCart();
  const [done,setDone] = useState("");
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const payload = { name:String(data.get("name")), phone:String(data.get("phone")), email:String(data.get("email")||""), state:String(data.get("state")), city:String(data.get("city")), address:String(data.get("address")), instructions:String(data.get("instructions")||""), items:c.items.map(i=>({id:i.id,name:i.name,quantity:i.quantity,price:i.price})) };
    let reference="Pending database configuration";
    try {
      const response=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      if(response.ok){ const result=await response.json(); reference=result.orderReference; }
    } catch {}
    const lines=c.items.map(i=>`• ${i.name} × ${i.quantity} — ${formatNaira(i.price)} each`).join("\n");
    const message=["SECRET OF A WOMAN — NEW ORDER",`Order reference: ${reference}`,`Customer: ${payload.name}`,`Phone: ${payload.phone}`,`Email: ${payload.email||"Not provided"}`,`Address: ${payload.address}, ${payload.city}, ${payload.state}`,"",lines,`Subtotal: ${formatNaira(c.subtotal)}`,"Delivery fee: Pending confirmation",`Estimated total: ${formatNaira(c.subtotal)}`,`Instructions: ${payload.instructions||"None"}`,"","Please confirm stock, delivery fee and availability."].join("\n");
    window.open(`https://wa.me/2347060540118?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
    setDone("WhatsApp has been opened. The order is pending until our team confirms availability and delivery with you. If database integration is connected, a pending record has been saved before redirect.");
  };
  return <div className="page"><p className="eyebrow">Secure checkout</p><h1>WhatsApp checkout</h1>{done&&<div className="notice" style={{marginBottom:20}}>{done}</div>}<div className="checkout-layout"><form className="content-card form-grid" onSubmit={submit}>
<div className="field full"><label>Full name *</label><input name="name" required/></div><div className="field"><label>WhatsApp / phone *</label><input name="phone" required/></div><div className="field"><label>Email (optional)</label><input name="email" type="email"/></div><div className="field"><label>State *</label><input name="state" required/></div><div className="field"><label>City *</label><input name="city" required/></div><div className="field full"><label>Full delivery address *</label><textarea name="address" required rows={3}/></div><div className="field full"><label>Delivery instructions</label><textarea name="instructions" rows={3}/></div><button className="button button-dark field full" disabled={c.items.length===0}>Order via WhatsApp</button></form><aside className="summary"><h2>Order summary</h2>{c.items.map(i=><div className="summary-row" key={i.id}><span>{i.name} × {i.quantity}</span><b>{formatNaira((i.price||0)*i.quantity)}</b></div>)}<hr/><div className="summary-row"><span>Subtotal</span><b>{formatNaira(c.subtotal)}</b></div><div className="summary-row"><span>Delivery</span><span>Pending confirmation</span></div></aside></div></div>;
}
