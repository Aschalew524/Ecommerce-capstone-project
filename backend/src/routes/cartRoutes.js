const express = require("express");
const router = express.Router();
const {
  addToCart,
  getCart,
  updateCartItem,
  removeFromCart,
} = require("../controllers/cartController");
const auth = require("../middleware/auth");

router.post("/", auth.protect, addToCart); // Add product
router.get("/", auth.protect, getCart); // Get cart
router.patch("/items/:itemId", auth.protect, updateCartItem);
router.delete("/items/:itemId", auth.protect, removeFromCart);

module.exports = router;
