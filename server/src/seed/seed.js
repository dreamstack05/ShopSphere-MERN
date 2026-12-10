import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
dotenv.config();

const products = [
  ["Everyday Knit Sneakers","Fashion",2999,4499,"sneakers",true,24],
  ["Studio Wireless Headphones","Electronics",3499,4999,"headphones",true,18],
  ["SlimBook Air Laptop","Electronics",58999,64999,"laptop",true,8],
  ["Pastel Steel Bottle","Home & Living",799,1199,"bottle",false,42],
  ["Classic Minimal Watch","Accessories",2499,3499,"watch",true,16],
  ["Creator Mirrorless Camera","Electronics",42999,47999,"camera",false,6],
  ["Everyday Travel Backpack","Fashion",1899,2499,"backpack",true,30],
  ["Glow Skincare Set","Beauty",1299,1699,"skincare",false,20],
  ["Green Desk Plant","Home & Living",599,799,"plant",false,35]
].map(([name,category,price,oldPrice,image,featured,stock]) => ({
  name, category, price, oldPrice, image: `/images/products/${image}.jpg`,
  featured, stock, rating: 4.5,
  description: `${name} is a thoughtfully selected ShopSphere product, designed to bring quality and everyday convenience to your routine.`
}));

try {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("Demo products added successfully");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
