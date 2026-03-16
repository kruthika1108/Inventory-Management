const express = require("express");
const router = express.Router();

router.post("/", async (req, res) => {

  try {

    const { message } = req.body;

    const msg = message.toLowerCase();

    let reply = "I'm here to help with the Inventory System.";

    if (msg.includes("add product")) {
      reply = "Go to the Products page and click 'Add Product'. Fill product name, SKU, category, supplier, quantity and price.";
    }

    else if (msg.includes("stock in")) {
      reply = "Use the Stock In page to increase inventory quantity.";
    }

    else if (msg.includes("stock out")) {
      reply = "Use the Stock Out page when products are sold or removed.";
    }

    else if (msg.includes("supplier")) {
      reply = "Suppliers are companies that provide products. You can manage them on the Suppliers page.";
    }

    else if (msg.includes("low stock")) {
      reply = "Low Stock page shows products whose quantity is below the safe level.";
    }

    else if (msg.includes("report")) {
      reply = "Reports page shows stock statistics and summaries.";
    }

    res.json({ reply });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      reply: "Server error. Please try again."
    });

  }

});

module.exports = router;