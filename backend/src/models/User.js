const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    avatar: {
        type: String,
        default: "https://i.pravatar.cc/150?img=3" // default avatar URL
    },
    isAdmin: { type: Boolean, default: false }
});

module.exports = mongoose.model("User", userSchema);
