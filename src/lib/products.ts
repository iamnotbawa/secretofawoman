export type Product = {
  id: string; name: string; slug: string; description: string; price: number | null;
  sale_price?: number | null; category: string; stock: number; featured?: boolean;
  published: boolean; review_required?: boolean; image: string;
};

export const products: Product[] = [
  { id:"secret-flame", name:"Secret Flame", slug:"secret-flame", description:"A herbal wellness product. Verified ingredients and usage information are pending review.", price:15000, category:"Herbal Wellness", stock:0, featured:true, published:false, review_required:true, image:"/products/secret-flame.svg" },
  { id:"sirrin-mu-mata", name:"Sirrin Mu Mata", slug:"sirrin-mu-mata", description:"A herbal wellness product. Verified ingredients and usage information are pending review.", price:5000, category:"Herbal Wellness", stock:0, published:false, review_required:true, image:"/products/sirrin-mu-mata.svg" },
  { id:"royal-roots", name:"Royal Roots", slug:"royal-roots", description:"A herbal wellness product. Verified ingredients and usage information are pending review.", price:10000, category:"Herbal Wellness", stock:0, published:false, review_required:true, image:"/products/royal-roots.svg" },
  { id:"herbal-chicken", name:"Herbal Chicken", slug:"herbal-chicken", description:"Herbal chicken — per serving. Verified preparation and ingredient information is pending review.", price:20000, category:"Herbal Preparations", stock:0, published:false, review_required:true, image:"/products/herbal-chicken.svg" },
  { id:"nima", name:"N’Ima", slug:"nima", description:"A herbal wellness product. Verified ingredients and usage information are pending review.", price:15000, category:"Herbal Wellness", stock:0, published:false, review_required:true, image:"/products/nima.svg" },
  { id:"back-to-virgin", name:"Back to Virgin", slug:"back-to-virgin", description:"A herbal wellness product. Verified ingredients and usage information are pending review.", price:15000, category:"Herbal Wellness", stock:0, published:false, review_required:true, image:"/products/back-to-virgin.svg" },
  { id:"ruwan-tabaje", name:"Ruwan Tabaje", slug:"ruwan-tabaje", description:"A herbal wellness product. Price and verified product information are pending review.", price:null, category:"Herbal Wellness", stock:0, published:false, review_required:true, image:"/products/ruwan-tabaje.svg" }
];

export const formatNaira = (value: number | null) => value == null ? "Price to be confirmed" : `₦${value.toLocaleString("en-NG")}`;
