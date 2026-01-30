const PriceAlert = require("../models/PriceAlert");
const Product = require("../models/Product");
const User = require("../models/User");
const sendEmail = require("../utils/mailer");

const checkPriceAlerts = async () => {
  try {
    // Find all active price alerts that haven't been sent yet
    const alerts = await PriceAlert.find({ is_sent: false })
      .populate("user")
      .populate("product");

    for (const alert of alerts) {
      const product = alert.product;
      const user = alert.user;

      if (!product || !user) {
        console.log(`Skipping alert ${alert._id}: missing product or user`);
        continue;
      }

      // Check if current price is at or below target price
      if (product.price <= alert.target_price) {
        // Send email notification
        const subject = `Price Alert: ${product.name} is now ${product.price} ETB`;
        const text = `Hello ${user.name},\n\nGood news! The price of ${product.name} has dropped to ${product.price} ETB, which is below your target price of ${alert.target_price} ETB.\n\nCheck it out now!`;

        await sendEmail(user.email, subject, text);

        // Mark alert as sent
        alert.is_sent = true;
        alert.notified_at = new Date();
        await alert.save();

        console.log(`Price alert sent to ${user.email} for product ${product.name}`);
      }
    }

    console.log(`Price alert check completed. Processed ${alerts.length} alerts.`);
  } catch (error) {
    console.error("Error checking price alerts:", error);
  }
};

module.exports = checkPriceAlerts;
