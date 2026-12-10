import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Truck, ShieldCheck, Headphones, RefreshCw, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api";
import ProductCard from "../components/ProductCard";

const categories = [
  {name:"Electronics",icon:"⌘",tone:"lavender"},
  {name:"Fashion",icon:"✦",tone:"rose"},
  {name:"Home & Living",icon:"⌂",tone:"sand"},
  {name:"Beauty",icon:"❀",tone:"pink"},
  {name:"Accessories",icon:"◈",tone:"blue"}
];
export default function Home() {
  const [products,setProducts] = useState([]);
  useEffect(()=>{ api.get("/products").then(r=>setProducts(r.data)).catch(()=>{}); },[]);
  const featured = products.filter(p=>p.featured).slice(0,4);
  return <main>
    <section className="hero">
      <img src="/images/hero-banner.jpg" alt="ShopSphere seasonal shopping collection"/>
      <div className="hero-copy"><span className="eyebrow"><Sparkles size={14}/> THE EVERYDAY EDIT</span><h1>Find your next<br/><em>favourite thing.</em></h1><p>Good finds, great prices and little things that make every day better.</p><Link className="primary-btn" to="/shop">Explore the collection <ArrowRight size={17}/></Link><div className="hero-proof">Curated picks <i/> Simple shopping <i/> Delivered with care</div></div>
    </section>
    <section className="section"><div className="section-heading"><div><span className="eyebrow">EXPLORE THE STORE</span><h2>Shop by category</h2></div><Link to="/shop" className="text-link">View all <ArrowUpRight size={17}/></Link></div>
      <div className="category-grid">{categories.map((c,i)=><Link key={c.name} to={`/shop?category=${encodeURIComponent(c.name)}`} className={`category-tile ${c.tone}`}><span className="category-icon">{c.icon}</span><b>{c.name}</b><small>Explore collection <ArrowRight size={12}/></small></Link>)}</div>
    </section>
    <section className="section featured-section"><div className="section-heading"><div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>Popular right now</h2><p>Customer favourites worth a closer look.</p></div><Link to="/shop" className="text-link">Shop all products <ArrowUpRight size={17}/></Link></div>
      {featured.length ? <div className="product-grid">{featured.map(p=><ProductCard key={p._id} product={p}/>)}</div> : <div className="empty-products">Your collection is getting ready. Start the API and seed the demo products to see the store come alive.</div>}
    </section>
    <section className="benefits"><div><Truck/><b>Free delivery</b><span>On eligible orders</span></div><div><ShieldCheck/><b>Secure checkout</b><span>Protected account</span></div><div><Headphones/><b>Here to help</b><span>Friendly support</span></div><div><RefreshCw/><b>Easy returns</b><span>Hassle-free process</span></div></section>
    <section className="bottom-promo"><div><span className="eyebrow">A LITTLE SOMETHING FOR YOU</span><h2>Make room for<br/>something lovely.</h2><p>Explore useful finds across the ShopSphere collection.</p><Link to="/shop" className="dark-btn">Browse the store <ArrowRight size={16}/></Link></div><div className="promo-art"><img src="/images/products/backpack.jpg" alt="Everyday backpack"/></div></section>
  </main>;
}
