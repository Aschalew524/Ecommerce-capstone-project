const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/auth");
const upload = require("../middleware/upload");

const {
  addProduct,
  updateProduct,
  deleteProduct,
  getProducts,
} = require("../controllers/adminProductController");
const {
  addCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/adminCategoryController");
const {
  getAllOrders,
  updateOrderToDelivered,
} = require("../controllers/adminOrderController");

// Admin-only product routes
router.get("/products", protect, admin, getProducts);
router.post("/products", protect, admin, upload.single("image"), addProduct);
router.put(
  "/products/:id",
  protect,
  admin,
  upload.single("image"),
  updateProduct,
);
router.delete("/products/:id", protect, admin, deleteProduct);

// Admin-only category routes
router.post("/categories", protect, admin, addCategory);
router.put("/categories/:id", protect, admin, updateCategory);
router.delete("/categories/:id", protect, admin, deleteCategory);

// Admin-only order routes
router.get("/orders", protect, admin, getAllOrders);
router.put("/orders/:id/deliver", protect, admin, updateOrderToDelivered);

module.exports = router;
