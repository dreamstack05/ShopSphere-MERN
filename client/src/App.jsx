import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ShopProvider } from "./context/ShopContext";
import { Header, Footer } from "./components/Layout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Auth from "./pages/Auth";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";
import "./styles.css";

function StoreRoutes() {
  return <><Header/><Routes>
    <Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/>
    <Route path="/product/:id" element={<Product/>}/><Route path="/login" element={<Auth/>}/>
    <Route path="/register" element={<Auth register/>}/><Route path="/cart" element={<Cart/>}/>
    <Route path="/checkout" element={<Checkout/>}/><Route path="/orders" element={<Orders/>}/>
    <Route path="/admin" element={<Admin/>}/><Route path="*" element={<main className="page-shell empty-state"><h1>Page not found</h1></main>}/>
  </Routes><Footer/></>;
}
export default function App(){return <ShopProvider><BrowserRouter><StoreRoutes/></BrowserRouter></ShopProvider>;}
