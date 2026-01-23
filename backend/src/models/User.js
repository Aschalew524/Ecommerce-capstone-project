const mongoose = require("mongoose");

//  this user model
const userSchema = new mongoose.Schema({
    // user schema
    name: String,
    email: { type: String, unique: true },
    password: String,
    // avatar
    // avatar is optional
    avatar: {
        type: String,
        default: "https://i.pravatar.cc/150?img=3" // default avatar URL
    },
    isAdmin: { type: Boolean, default: false }
});




module.exports = mongoose.model("User", userSchema);
