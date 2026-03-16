const express = require("express");
const router = express.Router();
const Supplier = require("../models/Supplier");

// GET all suppliers
router.get("/", async (req, res) => {
  const suppliers = await Supplier.find();
  res.json(suppliers);
});

// CREATE supplier
router.post("/", async (req, res) => {
  const supplier = new Supplier(req.body);
  await supplier.save();
  res.json(supplier);
});

// UPDATE supplier
router.put("/:id", async (req, res) => {
  const supplier = await Supplier.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(supplier);
});

// DELETE supplier
router.delete("/:id", async (req, res) => {
  await Supplier.findByIdAndDelete(req.params.id);
  res.json({ message: "Supplier deleted" });
});

module.exports = router;