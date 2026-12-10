import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  category: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  oldPrice: { type: Number, default: 0 },
  image: { type: String, default: "/images/products/plant.jpg" },
  stock: { type: Number, default: 10, min: 0 },
  featured: { type: Boolean, default: false },
  rating: { type: Number, default: 4.5 }
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
