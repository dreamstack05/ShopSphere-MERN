import React from "react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api";
import ProductCard from "../components/ProductCard";
import { SlidersHorizontal } from "lucide-react";
export default function Shop() {
  const [params,setParams] = useSearchParams();
  const [products,setProducts] = useState([]);
  const [loading,setLoading] = useState(true);
  const search=params.get("search")||"", category=params.get("category")||"All";
  const sort=params.get("sort")||"";
  useEffect(()=>{setLoading(true);api.get("/products",{params:{search,category,sort}}).then(r=>setProducts(r.data)).catch(()=>setProducts([])).finally(()=>setLoading(false));},[search,category,sort]);
  const update=(key,value)=>{const next=new URLSearchParams(params);value?next.set(key,value):next.delete(key);setParams(next);};
  return <main className="page-shell"><div className="page-title"><span className="eyebrow">THE SHOPSPHERE COLLECTION</span><h1>Find something good.</h1><p>Browse the collection and discover your next everyday favourite.</p></div>
    <div className="shop-toolbar"><div className="filter-label"><SlidersHorizontal size={17}/> <b>Refine your search</b></div><select value={category} onChange={e=>update("category",e.target.value)}><option value="All">All categories</option>{["Electronics","Fashion","Home & Living","Beauty","Accessories"].map(x=><option key={x}>{x}</option>)}</select><select value={sort} onChange={e=>update("sort",e.target.value)}><option value="">Recommended</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="newest">Newest first</option></select><span className="result-count">{products.length} products</span></div>
    {loading?<div className="loading">Loading the collection…</div>:products.length?<div className="product-grid shop-grid">{products.map(p=><ProductCard key={p._id} product={p}/>)}</div>:<div className="empty-state"><h2>No products found</h2><p>Try another search or category.</p><button className="primary-btn" onClick={()=>setParams({})}>Clear filters</button></div>}
  </main>;
}
