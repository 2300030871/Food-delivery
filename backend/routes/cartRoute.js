import express from "express";
import Cart from "../models/cartModel.js"; // create cartModel.js

const router = express.Router();

// Add item to cart
router.post("/", async (req, res) => {
  try {
    const newCartItem = new Cart(req.body);
    await newCartItem.save();
    res.status(201).json(newCartItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all cart items
router.get("/", async (req, res) => {
  try {
    const cartItems = await Cart.find();
    res.json(cartItems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
