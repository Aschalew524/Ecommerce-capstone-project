const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./src/models/Product");
const Category = require("./src/models/Category");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/ecommerce";

const sampleProducts = [
  {
    name: "Classic White T-Shirt",
    price: 299,
    description: "Comfortable cotton t-shirt perfect for everyday wear. Available in multiple sizes and colors.",
    image: "https://via.placeholder.com/400x400?text=White+T-Shirt",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", value: "white", hex: "#FFFFFF" },
      { name: "Black", value: "black", hex: "#000000" },
      { name: "Gray", value: "gray", hex: "#808080" }
    ],
    stock: 50,
    status: "Active"
  },
  {
    name: "Denim Jeans",
    price: 899,
    description: "Classic blue denim jeans with a perfect fit. Made from high-quality denim fabric.",
    image: "https://via.placeholder.com/400x400?text=Denim+Jeans",
    sizes: ["28", "30", "32", "34", "36"],
    colors: [
      { name: "Blue", value: "blue", hex: "#0000FF" },
      { name: "Dark Blue", value: "darkblue", hex: "#00008B" }
    ],
    stock: 30,
    status: "Active"
  },
  {
    name: "Running Shoes",
    price: 2499,
    description: "Comfortable running shoes with excellent cushioning and support for your daily runs.",
    image: "https://via.placeholder.com/400x400?text=Running+Shoes",
    sizes: ["7", "8", "9", "10", "11"],
    colors: [
      { name: "Black", value: "black", hex: "#000000" },
      { name: "White", value: "white", hex: "#FFFFFF" },
      { name: "Red", value: "red", hex: "#FF0000" }
    ],
    stock: 25,
    status: "Active"
  },
  {
    name: "Leather Jacket",
    price: 3999,
    description: "Stylish leather jacket that never goes out of fashion. Perfect for cool weather.",
    image: "https://via.placeholder.com/400x400?text=Leather+Jacket",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Brown", value: "brown", hex: "#8B4513" },
      { name: "Black", value: "black", hex: "#000000" }
    ],
    stock: 15,
    status: "Active"
  },
  {
    name: "Cotton Hoodie",
    price: 1299,
    description: "Warm and cozy hoodie made from premium cotton. Perfect for casual wear.",
    image: "https://via.placeholder.com/400x400?text=Cotton+Hoodie",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Gray", value: "gray", hex: "#808080" },
      { name: "Navy", value: "navy", hex: "#000080" },
      { name: "Black", value: "black", hex: "#000000" }
    ],
    stock: 40,
    status: "Active"
  },
  {
    name: "Sneakers",
    price: 1999,
    description: "Trendy sneakers for everyday style. Lightweight and comfortable.",
    image: "https://via.placeholder.com/400x400?text=Sneakers",
    sizes: ["7", "8", "9", "10", "11"],
    colors: [
      { name: "White", value: "white", hex: "#FFFFFF" },
      { name: "Black", value: "black", hex: "#000000" }
    ],
    stock: 35,
    status: "Active"
  },
  {
    name: "Summer Dress",
    price: 1499,
    description: "Beautiful summer dress perfect for warm weather. Light and airy fabric.",
    image: "https://via.placeholder.com/400x400?text=Summer+Dress",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Pink", value: "pink", hex: "#FFC0CB" },
      { name: "Blue", value: "blue", hex: "#0000FF" },
      { name: "Yellow", value: "yellow", hex: "#FFFF00" }
    ],
    stock: 20,
    status: "Active"
  },
  {
    name: "Backpack",
    price: 799,
    description: "Durable backpack with multiple compartments. Perfect for school or travel.",
    image: "https://via.placeholder.com/400x400?text=Backpack",
    sizes: ["One Size"],
    colors: [
      { name: "Black", value: "black", hex: "#000000" },
      { name: "Blue", value: "blue", hex: "#0000FF" },
      { name: "Red", value: "red", hex: "#FF0000" }
    ],
    stock: 45,
    status: "Active"
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB");

    // Clear existing products and categories
    await Product.deleteMany({});
    await Category.deleteMany({});
    console.log("🗑️  Cleared existing data");

    // Create a default category
    let defaultCategory = await Category.findOne({ name: "General" });
    if (!defaultCategory) {
      defaultCategory = await Category.create({
        name: "General"
      });
      console.log("✅ Created default category");
    } else {
      console.log("✅ Using existing category");
    }

    // Add products with category
    const productsWithCategory = sampleProducts.map(product => ({
      ...product,
      category: defaultCategory._id
    }));

    const createdProducts = await Product.insertMany(productsWithCategory);
    console.log(`✅ Created ${createdProducts.length} products`);

    console.log("\n🎉 Database seeded successfully!");
    console.log(`📦 Total products: ${createdProducts.length}`);
    console.log("\nYou can now start the backend server and see the products on the frontend!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();

