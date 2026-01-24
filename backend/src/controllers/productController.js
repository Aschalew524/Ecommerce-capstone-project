// controllers/productController.js
const Product = require("../models/Product");

// Get all products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find(); // ✅ use model directly
    res.json(products); q q
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getProducts };
