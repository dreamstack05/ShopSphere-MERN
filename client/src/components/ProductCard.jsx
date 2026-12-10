
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useShop } from "../context/ShopContext";

export default function ProductCard({ product }) {
  const { addToCart } = useShop();
  const [saved, setSaved] = useState(false);

  const discount =
    product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : 0;

  return (
    <article className="product-card">
      <div className="product-photo">
        <Link to={`/product/${product._id}`}>
          <img src={product.image} alt={product.name} />
        </Link>

        {discount > 0 && (
          <span className="discount">{discount}% OFF</span>
        )}

        <button
          className={`wish ${saved ? "saved" : ""}`}
          onClick={() => setSaved(!saved)}
          aria-label="Save product"
        >
          <Heart
            size={18}
            fill={saved ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>

        <Link
          to={`/product/${product._id}`}
          className="product-name"
        >
          {product.name}
        </Link>

        <span className="rating">
          <Star size={14} fill="currentColor" />
          {product.rating || "4.5"}
          <small>· customer favourite</small>
        </span>

        <div className="price-row">
          <strong>
            ₹{Number(product.price).toLocaleString("en-IN")}
          </strong>

          {product.oldPrice > product.price && (
            <del>
              ₹{Number(product.oldPrice).toLocaleString("en-IN")}
            </del>
          )}
        </div>

        <button
          className="add-btn"
          onClick={() => addToCart(product)}
        >
          <ShoppingCart size={16} />
          Add to cart
        </button>
      </div>
    </article>
  );
}
