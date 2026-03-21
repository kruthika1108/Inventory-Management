const express = require("express");
const router = express.Router();

const Product = require("../models/ProductModel");
const StockHistory = require("../models/StockHistoryModel");
const { protect } = require("../middlewares/ProtectRouters");


// POST /api/stock/in
router.post("/in", protect, async (req, res) => {

  try {

    const { productId, quantity, reason } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ message: "Invalid quantity" });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    product.quantity += Number(quantity);
    await product.save();

    await StockHistory.create({
      user: req.user.id,
      productId,
      type: "IN",
      quantity,
      reason,
    });

    res.json({ message: "Stock In successful", currentQuantity: product.quantity });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


// POST /api/stock/out
router.post("/out", protect, async (req, res) => {

  try {

    const { productId, quantity, reason } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ message: "Invalid quantity" });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.quantity < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    product.quantity -= Number(quantity);
    await product.save();

    await StockHistory.create({
      user: req.user.id,
      productId,
      type: "OUT",
      quantity,
      reason,
    });

    res.json({ message: "Stock Out successful", currentQuantity: product.quantity });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


// GET /api/stock/history
router.get("/history", protect, async (req, res) => {

  try {

    const history = await StockHistory.find({ user: req.user.id })
      .populate("productId", "name")
      .sort("-createdAt");

    // Map to ensure frontend gets item.product.name
    const historyWithProduct = history.map(item => {
      const historyObj = item.toObject();
      return {
        ...historyObj,
        product: historyObj.productId
      };
    });

    res.json(historyWithProduct);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


module.exports = router;
