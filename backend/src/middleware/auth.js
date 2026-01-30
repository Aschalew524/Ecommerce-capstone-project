// Authentication & authorization middleware
const jwt = require("jsonwebtoken");
const User = require("../models/User"); // ensure User model exposes `isAdmin` when needed

// Protect routes: only logged-in users
exports.protect = async (req, res, next) => {
  // Expect header format: "Authorization: Bearer <token>"
  const authHeader = req.header("Authorization");
  const token = authHeader ? authHeader.split(" ")[1] : null;

  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // fetch full user from DB (optional but useful for admin check)
    req.user = await User.findById(decoded.id).select("-password");

    next();
  } catch (err) {
    return res.status(401).json({ message: "Token is not valid" });
  }
};

// Admin-only middleware
exports.admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    return res.status(403).json({ message: "Admin access only" });
  }
};
