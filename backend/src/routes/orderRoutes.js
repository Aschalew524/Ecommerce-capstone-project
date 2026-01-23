const express = require("express");
const router = express.Router();
const {
  createOrder,
  getOrderById,
  getMyOrders,
} = require("../controllers/orderController");
const { protect } = require("../middleware/auth");

// Create order
router.post("/", protect, createOrder);

// Get order by ID
router.get("/:id", protect, getOrderById);

// Get my orders
router.get("/", protect, getMyOrders);

module.exports = router;