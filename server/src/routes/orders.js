import { Router } from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();

router.post("/", protect, async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!Array.isArray(items) || !items.length) return res.status(400).json({ message: "Your cart is empty" });
    const orderItems = [];
    let total = 0;
    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ message: "A product in your cart is unavailable" });
      const quantity = Math.max(1, Number(item.quantity) || 1);
      if (product.stock < quantity) return res.status(400).json({ message: `${product.name} does not have enough stock` });
      orderItems.push({ product: product._id, name: product.name, image: product.image, price: product.price, quantity });
      total += product.price * quantity;
      product.stock -= quantity;
      await product.save();
    }
    const order = await Order.create({ user: req.user._id, items: orderItems, shippingAddress, total });
    res.status(201).json(order);
  } catch { res.status(500).json({ message: "Could not place order" }); }
});

router.get("/mine", protect, async (req, res) => {
  res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }));
});

router.get("/", protect, adminOnly, async (req, res) => {
  res.json(await Order.find().populate("user", "name email").sort({ createdAt: -1 }));
});

router.patch("/:id/status", protect, adminOnly, async (req, res) => {
  const allowed = ["Placed", "Processing", "Shipped", "Delivered"];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid status" });
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json(order);
});

export default router;
