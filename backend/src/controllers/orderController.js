const Order = require("../models/Order");
const Cart = require("../models/Cart");

// Create a new order
exports.createOrder = async (req, res) => {
  try {
    const userId = req.user._id; // from auth middleware
    const { shippingAddress } = req.body;

    if (!shippingAddress) {
      return res.status(400).json({ message: "Shipping address is required" });
    }

    // 1. Get user's cart
    const cart = await Cart.findOne({ user: userId }).populate("items.product");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // 2. Create order (all qty = 1, no shipping price)
    const order = new Order({
      user: userId,
      orderItems: cart.items.map((item) => ({
        product: item.product._id,
        name: item.product.name,
        qty: 1, // force 1 for all
        price: item.product.price, // use product price
      })),
      shippingAddress,
      deliveredAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 1 month later
    });

    await order.save();

    // 3. Clear cart after placing order
    cart.items = [];
    await cart.save();

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get order by ID
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("orderItems.product", "name");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all orders for logged-in user
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
