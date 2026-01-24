const mongoose = require("mongoose");

const priceAlertSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  product: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Product", 
    required: true 
  },
  desired_percent: { 
    type: Number, 
    required: true 
  },
  target_price: { 
    type: Number, 
    required: true 
  },
  is_sent: { 
    type: Boolean, 
    default: false 
  },
  created_at: { 
    type: Date, 
    default: Date.now 
  },
  notified_at: { 
    type: Date 
  }
});

module.exports = mongoose.model("PriceAlert", priceAlertSchema);
