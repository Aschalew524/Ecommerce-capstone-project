const Review = require("../models/Review");

// Add a review
exports.createReview = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    const review = new Review({
      user: req.user._id,
      product: productId,
      rating,
      comment,
    });
    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all reviews for a product
exports.getReviewsByProduct = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId }).populate("user", "name");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
