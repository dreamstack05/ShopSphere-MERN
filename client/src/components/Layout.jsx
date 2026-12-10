import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, UserRound, Menu, Heart, Package, LogOut } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { useState } from "react";

export function Header() {
  const { count, user, logout } = useShop();
  const [term, setTerm] = useState("");
  const navigate = useNavigate();
  const submit = (e) => { e.preventDefault(); navigate(`/shop?search=${encodeURIComponent(term)}`); };
  return <>
    <div className="top-strip"><span>✦ Free shipping on orders above ₹999</span><span>Easy returns · Secure checkout · Customer support</span></div>
    <header className="header">
      <Link to="/" className="brand"><span className="brand-mark"><ShoppingBag size={23}/></span><span>Shop<span>Sphere</span></span></Link>
      <form className="search-box" onSubmit={submit}><Search size={19}/><input value={term} onChange={e=>setTerm(e.target.value)} placeholder="Search for products, brands and more..."/><button>Search</button></form>
      <nav className="header-actions">
        {user ? <div className="user-menu"><span><UserRound size={18}/> {user.name.split(" ")[0]}</span><div className="dropdown"><Link to="/orders"><Package size={15}/> My orders</Link>{user.role==="admin" && <Link to="/admin">Admin dashboard</Link>}<button onClick={logout}><LogOut size={15}/> Logout</button></div></div> : <Link to="/login" className="action-link"><UserRound size={19}/> <span>Login</span></Link>}
        <Link to="/cart" className="cart-link"><ShoppingBag size={21}/><span>Cart</span><b>{count}</b></Link>
      </nav>
    </header>
    <div className="nav-wrap"><div className="mobile-menu"><Menu size={19}/> Categories</div><nav className="main-nav"><NavLink to="/">Home</NavLink><NavLink to="/shop">Shop</NavLink><NavLink to="/shop?category=Electronics">Electronics</NavLink><NavLink to="/shop?category=Fashion">Fashion</NavLink><NavLink to="/shop?category=Home%20%26%20Living">Home & Living</NavLink><NavLink to="/shop?category=Beauty">Beauty</NavLink></nav><span className="nav-note">Thoughtful picks. Everyday prices.</span></div>
  </>;
}
export function Footer() {
  return <footer className="footer"><div className="footer-main"><div><Link to="/" className="brand footer-brand">Shop<span>Sphere</span></Link><p>Your everyday marketplace for useful finds, thoughtful gifts and little upgrades.</p></div><div><b>Shop</b><Link to="/shop">All products</Link><Link to="/shop?category=Electronics">Electronics</Link><Link to="/shop?category=Fashion">Fashion</Link></div><div><b>Help</b><Link to="/orders">Track orders</Link><Link to="/cart">Shopping cart</Link><a href="mailto:hello@shopsphere.demo">Contact support</a></div><div><b>Shop with confidence</b><span>Secure checkout</span><span>Easy returns</span><span>Helpful support</span></div></div><div className="footer-bottom">© {new Date().getFullYear()} ShopSphere. Built as a MERN full-stack project.</div></footer>;
}
