const Product = require("../models/Product");
const Category = require("../models/Category"); // your Category model


exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("category"); // include category info
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// Add product
exports.addProduct = async (req, res) => {
  try {
    const { name, price, description, category, sizes, colors, stock, status } = req.body;

    // Find or create category
    let cat = await Category.findOne({ name: category });
    if (!cat) {
      cat = await Category.create({ name: category });
    }

    // Parse sizes and colors if sent as JSON strings
    const parsedSizes = typeof sizes === "string" ? JSON.parse(sizes) : sizes;
    const parsedColors = typeof colors === "string" ? JSON.parse(colors) : colors;

    // Use uploaded file path (multer gives req.file)
    const imagePath = req.file ? req.file.path.replace(/\\/g, "/") : "";

    const product = new Product({
      name,
      price,
      description: description || "",
      category: cat._id,
      image: imagePath,
      stock: stock || 0,
      status: status || "Active",
      sizes: parsedSizes || [],
      colors: parsedColors || [],
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Update product
exports.updateProduct = async (req, res) => {
  try {
    const { name, price, description, category, sizes, colors, stock, status, image } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    // Update fields if new values exist
    product.name = name ?? product.name;
    product.price = price ?? product.price;
    product.description = description ?? product.description;
    product.stock = stock !== undefined ? stock : product.stock;
    product.status = status ?? product.status;
    product.image = image ?? product.image;

    // Handle category properly
    if (category) {
      let cat = await Category.findOne({ name: category });
      if (!cat) {
        cat = await Category.create({ name: category });
      }
      product.category = cat._id;
    }

    // Ensure sizes/colors are arrays
    if (sizes) product.sizes = typeof sizes === "string" ? JSON.parse(sizes) : sizes;
    if (colors) product.colors = typeof colors === "string" ? JSON.parse(colors) : colors;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (err) {
    console.error("Update product error:", err);
    res.status(500).json({ message: err.message });
  }
};



// Delete product (unchanged)
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    await product.deleteOne();
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
