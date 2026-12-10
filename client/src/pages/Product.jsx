import React from "react";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck } from "lucide-react";
import api from "../api";
import { useShop } from "../context/ShopContext";
export default function Product() {
  const {id}=useParams(); const [product,setProduct]=useState(null); const [error,setError]=useState("");
  const {addToCart}=useShop();
  useEffect(()=>{api.get(`/products/${id}`).then(r=>setProduct(r.data)).catch(()=>setError("This product could not be found."));},[id]);
  if(error)return <main className="page-shell empty-state"><h2>{error}</h2><Link to="/shop" className="primary-btn">Back to shop</Link></main>;
  if(!product)return <div className="loading">Loading product…</div>;
  return <main className="page-shell"><Link to="/shop" className="back-link"><ArrowLeft size={16}/> Back to collection</Link><section className="product-detail"><div className="detail-image"><img src={product.image} alt={product.name}/></div><div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><div className="rating">★ {product.rating || "4.5"} <small>· ShopSphere customer favourite</small></div><div className="detail-price">₹{Number(product.price).toLocaleString("en-IN")} {product.oldPrice>product.price&&<del>₹{Number(product.oldPrice).toLocaleString("en-IN")}</del>}</div><p>{product.description}</p><p className="stock-note">{product.stock>0?`${product.stock} available`: "Currently out of stock"}</p><button className="primary-btn" disabled={!product.stock} onClick={()=>addToCart(product)}><ShoppingCart size={18}/> Add to cart</button><div className="detail-perks"><span><Truck/> Delivery options at checkout</span><span><ShieldCheck/> Secure shopping experience</span></div></div></section></main>;
}
