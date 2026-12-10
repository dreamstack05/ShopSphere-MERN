import React from "react";
import { useEffect,useState } from "react";
import { Link,useLocation,useNavigate } from "react-router-dom";
import api from "../api";
import { useShop } from "../context/ShopContext";
export default function Orders() {
  const {user}=useShop(); const navigate=useNavigate(); const location=useLocation(); const [orders,setOrders]=useState([]); const [error,setError]=useState("");
  useEffect(()=>{if(!user){navigate("/login");return;}api.get("/orders/mine").then(r=>setOrders(r.data)).catch(e=>setError(e.response?.data?.message||"Could not load orders"));},[]);
  return <main className="page-shell"><div className="page-title"><span className="eyebrow">YOUR SHOPSPHERE ACCOUNT</span><h1>My orders</h1><p>Keep an eye on the things heading your way.</p></div>{location.state?.success&&<div className="success-banner">Your order has been placed successfully.</div>}{error&&<div className="form-error">{error}</div>}{orders.length?<div className="orders-list">{orders.map(o=><article className="order-card" key={o._id}><div className="order-head"><div><small>ORDER ID</small><b>#{o._id.slice(-8).toUpperCase()}</b></div><span className="status-pill">{o.status}</span><strong>₹{o.total.toLocaleString("en-IN")}</strong></div><div className="order-products">{o.items.map((i,n)=><div key={n}><img src={i.image} alt={i.name}/><span>{i.name} × {i.quantity}</span></div>)}</div><small>Placed on {new Date(o.createdAt).toLocaleDateString("en-IN")}</small></article>)}</div>:!error&&<div className="empty-state"><h2>No orders yet</h2><p>Your next favourite find is waiting.</p><Link to="/shop" className="primary-btn">Explore the shop</Link></div>}</main>;
}
