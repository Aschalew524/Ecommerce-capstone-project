const mongoose = require("mongoose");

// User schema / model
const userSchema = new mongoose.Schema({
  // basic profile
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },

  // avatar is optional
  avatar: {
    type: String,
    default: "https://i.pravatar.cc/150?img=3", // default avatar URL
  },

  // role flag
  isAdmin: { type: Boolean, default: false },
});

module.exports = mongoose.model("User", userSchema);
