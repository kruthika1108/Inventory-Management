const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true
  },

  sku: {
    type: String,
    required: true
  },

  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  },

  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Supplier"
  },

  quantity: {
    type: Number,
    default: 0
  },

  price: {
    type: Number,
    required: true
  },

  description: {
    type: String
  }

},
{
  timestamps: true
});

module.exports = mongoose.model("Product", productSchema);