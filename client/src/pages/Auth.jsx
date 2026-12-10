import React from "react";
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import api from "../api";
import { useShop } from "../context/ShopContext";
export default function Auth({register=false}) {
  const [form,setForm]=useState({name:"",email:"",password:""}); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  const {login}=useShop(); const navigate=useNavigate(); const location=useLocation();
  const submit=async e=>{e.preventDefault();setError("");setBusy(true);try{const {data}=await api.post(`/auth/${register?"register":"login"}`,form);login(data);navigate(location.state?.from||"/");}catch(err){setError(err.response?.data?.message||"Something went wrong. Please try again.");}finally{setBusy(false);}};
  return <main className="auth-shell"><div className="auth-card"><span className="eyebrow">{register?"JOIN THE COMMUNITY":"WELCOME BACK"}</span><h1>{register?"Create your account":"Sign in to ShopSphere"}</h1><p>{register?"A smoother way to shop your everyday favourites.":"Sign in to view your cart, orders and saved details."}</p><form onSubmit={submit}>{register&&<label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label>}<label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>Password<input required minLength="6" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 6 characters"/></label>{error&&<div className="form-error">{error}</div>}<button className="primary-btn full-btn" disabled={busy}>{busy?"Please wait…":register?"Create account":"Sign in"}</button></form><div className="auth-switch">{register?"Already have an account?":"New to ShopSphere?"} <Link to={register?"/login":"/register"}>{register?"Sign in":"Create an account"}</Link></div></div></main>;
}
