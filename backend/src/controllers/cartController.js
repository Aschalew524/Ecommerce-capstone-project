const Cart = require("../models/Cart");
const Product = require("../models/Product");

// Add product to cart (already done)
const addToCart = async (req, res) => {
  const userId = req.user.id;
  const { productId, quantity } = req.body;

  if (!productId)
    return res.status(400).json({ message: "Product ID is required" });

  try {
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const priceAtAdding = product.price;
    let cart = await Cart.findOne({ user: userId });

    if (!cart) cart = new Cart({ user: userId, items: [] });

    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId,
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity || 1;
      cart.items[itemIndex].price = priceAtAdding;
      cart.items[itemIndex].added_at = new Date();
    } else {
      cart.items.push({
        product: productId,
        quantity: quantity || 1,
        price: priceAtAdding,
        added_at: new Date(),
      });
    }

    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    console.error("Error adding to cart:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get user's cart
const getCart = async (req, res) => {
  const userId = req.user.id;
  try {
    const cart = await Cart.findOne({ user: userId }).populate("items.product");
    if (!cart) return res.status(200).json({ items: [] });
    res.status(200).json(cart);
  } catch (err) {
    console.error("Error fetching cart:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Remove product from cart
const removeFromCart = async (req, res) => {
  const userId = req.user.id;
  const { itemId } = req.params; // cart item _id

  if (!itemId) return res.status(400).json({ message: "Item ID is required" });

  try {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    // Filter out the item by cart subdocument _id
    const initialLength = cart.items.length;
    cart.items = cart.items.filter((item) => item._id.toString() !== itemId);

    if (cart.items.length === initialLength)
      return res.status(404).json({ message: "Item not found in cart" });

    await cart.save();

    res.status(200).json({ message: "Item removed", cart });
  } catch (err) {
    console.error("Error removing from cart:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update item selection
const updateCartItem = async (req, res) => {
  const userId = req.user.id;
  const { itemId } = req.params;
  const { selected } = req.body;

  try {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.id(itemId); // Use Mongoose subdocument id
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.selected = selected;
    await cart.save();
    res.status(200).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { addToCart, getCart, removeFromCart, updateCartItem };
