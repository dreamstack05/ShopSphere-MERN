import { Router } from "express";
import Product from "../models/Product.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { search = "", category = "", sort = "" } = req.query;
    const filter = {};
    if (search) filter.name = { $regex: search, $options: "i" };
    if (category && category !== "All") filter.category = category;
    let query = Product.find(filter);
    if (sort === "price-low") query = query.sort({ price: 1 });
    if (sort === "price-high") query = query.sort({ price: -1 });
    if (sort === "newest") query = query.sort({ createdAt: -1 });
    res.json(await query);
  } catch { res.status(500).json({ message: "Could not load products" }); }
});

router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch { res.status(400).json({ message: "Invalid product id" }); }
});

router.post("/", protect, adminOnly, async (req, res) => {
  try { res.status(201).json(await Product.create(req.body)); }
  catch { res.status(400).json({ message: "Please check product details" }); }
});

router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch { res.status(400).json({ message: "Could not update product" }); }
});

router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted" });
  } catch { res.status(400).json({ message: "Could not delete product" }); }
});

export default router;
