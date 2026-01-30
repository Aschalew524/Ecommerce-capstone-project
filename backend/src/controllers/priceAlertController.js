const Product = require("../models/Product"); // no curly braces
const PriceAlert = require("../models/PriceAlert");
const auth = require("../middleware/auth");

// Set a new price alert
const setPriceAlert = async (req, res) => {
  const { product_id, desired_percent } = req.body;
  const user_id = req.user._id; // from auth middleware

  if (!product_id || !desired_percent) {
    return res.status(400).json({ message: "Please provide product_id and desired_percent" });
  }

  try {
    // Get product price
    const product = await Product.findById(product_id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const product_price = product.price;
    const target_price = product_price * (1 - desired_percent / 100);

    // Create price alert
    const alert = new PriceAlert({
      user: user_id,
      product: product_id,
      desired_percent,
      target_price
    });

    await alert.save();

    res.status(201).json({
      message: "Price alert set successfully",
      alertId: alert._id
    });

  } catch (err) {
    console.error("Error setting price alert:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { setPriceAlert };
