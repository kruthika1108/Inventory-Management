const express = require("express");
const router = express.Router();

const Product = require("../models/ProductModel");
const StockHistory = require("../models/StockHistoryModel");


// GET ALL PRODUCTS
router.get("/", async (req, res) => {

  try {

    const products = await Product.find()
      .populate("category", "name")
      .populate("supplier", "name")
      .sort("-createdAt");

    res.json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


// ADD PRODUCT
router.post("/", async (req, res) => {

  try {

    const { name, sku, category, supplier, quantity, price, description } = req.body;

    const productData = {
      name,
      sku,
      quantity: quantity || 0,
      price,
      description
    };

    // Only set category if a valid value was provided
    if (category && category !== "") {
      productData.category = category;
    }

    // Only set supplier if a valid value was provided
    if (supplier && supplier !== "") {
      productData.supplier = supplier;
    }

    const product = new Product(productData);

    await product.save();

    // Populate the refs before sending back
    await product.populate("category", "name");
    await product.populate("supplier", "name");

    res.json(product);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


// UPDATE PRODUCT
router.put("/:id", async (req, res) => {

  try {

    const { name, sku, category, supplier, quantity, price, description } = req.body;

    const updateData = { name, sku, quantity, price, description };

    // Only set category if a valid value was provided, otherwise unset it
    if (category && category !== "") {
      updateData.category = category;
    } else {
      updateData.category = null;
    }

    // Only set supplier if a valid value was provided, otherwise unset it
    if (supplier && supplier !== "") {
      updateData.supplier = supplier;
    } else {
      updateData.supplier = null;
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    )
      .populate("category", "name")
      .populate("supplier", "name");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


// DELETE PRODUCT
router.delete("/:id", async (req, res) => {

  try {

    await Product.findByIdAndDelete(req.params.id);
    // Also remove stock history for this product
    await StockHistory.deleteMany({ productId: req.params.id });

    res.json({ message: "Product deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


// GET LOW STOCK PRODUCTS
router.get("/low-stock", async (req, res) => {

  try {

    const products = await Product.find({
      $or: [
        { $expr: { $lte: ["$quantity", "$minStock"] } },
        { quantity: { $lte: 10 } }
      ]
    })
      .populate("category", "name")
      .populate("supplier", "name")
      .sort("quantity");

    res.json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


module.exports = router;