const express = require("express");
const router = express.Router();

const Product = require("../models/ProductModel");


// GET ALL PRODUCTS
router.get("/", async (req, res) => {

  try {

    const products = await Product.find()
      .populate("category", "name")
      .populate("supplier", "name");

    res.json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


// ADD PRODUCT
router.post("/", async (req, res) => {

  try {

    const product = new Product(req.body);

    await product.save();

    res.json(product);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


// DELETE PRODUCT
router.delete("/:id", async (req, res) => {

  try {

    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: "Product deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


module.exports = router;