import React from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext";
export default function Cart() {
  const {cart,subtotal,changeQty,removeFromCart}=useShop();
  if(!cart.length)return <main className="page-shell empty-state"><div className="empty-icon"><ShoppingBag size={32}/></div><h1>Your cart is taking a little break.</h1><p>Find something you love and it will show up here.</p><Link className="primary-btn" to="/shop">Explore products <ArrowRight size={16}/></Link></main>;
  const shipping=subtotal>=999?0:79;
  return <main className="page-shell"><div className="page-title"><span className="eyebrow">YOUR BAG</span><h1>Shopping cart</h1><p>{cart.length} different product(s) in your cart.</p></div><div className="cart-layout"><div className="cart-items">{cart.map(item=><article className="cart-item" key={item._id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><Link to={`/product/${item._id}`}>{item.name}</Link><span>{item.category}</span><b>₹{Number(item.price).toLocaleString("en-IN")}</b><div className="qty-control"><button onClick={()=>changeQty(item._id,item.quantity-1)}><Minus size={14}/></button><span>{item.quantity}</span><button onClick={()=>changeQty(item._id,item.quantity+1)}><Plus size={14}/></button></div></div><button className="remove-btn" onClick={()=>removeFromCart(item._id)}><Trash2 size={17}/></button></article>)}</div><aside className="summary-card"><h2>Order summary</h2><div><span>Subtotal</span><b>₹{subtotal.toLocaleString("en-IN")}</b></div><div><span>Delivery</span><b>{shipping?"₹"+shipping:"FREE"}</b></div><div className="summary-total"><span>Total</span><strong>₹{(subtotal+shipping).toLocaleString("en-IN")}</strong></div><Link to="/checkout" className="primary-btn full-btn">Continue to checkout <ArrowRight size={16}/></Link><p>Secure checkout · Easy returns</p></aside></div></main>;
}
