const express = require("express");
const axios = require("axios");
const router = express.Router();

// POST /api/recommend
router.post("/", async (req, res) => {
  const { product_name } = req.body;

  if (!product_name) {
    return res.status(400).json({ error: "Product name is required" });
  }

  try {
    const response = await axios.post(
      "http://127.0.0.1:3000/recommend",
      { product_name },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    // Send Flask response to frontend
    res.json(response.data);
  } catch (error) {
    console.error("Error contacting Flask:", error.response?.data || error.message);
    res.status(500).json({ error: "Recommendation service unavailable" });
  }
});

module.exports = router;
