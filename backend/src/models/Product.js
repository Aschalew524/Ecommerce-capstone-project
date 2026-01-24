const mongoose = require('mongoose');

const colorSchema = new mongoose.Schema({
  name: { type: String, required: true },  // e.g., "Orange"
  value: { type: String, required: true }, // e.g., "orange"
  hex: { type: String }                    // e.g., "#FFA500"
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  status: { type: String },
  stock: { type: Number },
  image: { type: String },
  category: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true 
  },
  sizes: [{ type: String }],   // e.g., ["S", "M", "L"]
  colors: [colorSchema]        // list of available colors
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
