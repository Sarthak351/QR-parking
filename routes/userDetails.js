const express = require("express");
const router = express.Router();
const QRData = require("../models/qrdata");

// SCAN QR → Show Details
router.get("/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;
    const qrData = await QRData.findOne({ userId });

    if (!qrData) {
      return res.status(404).send("User details not found");
    }

    // If not parked → mark parked automatically
    if (qrData.status === "Not Parked") {
      qrData.status = "Parked";
      qrData.parkedAt = new Date();
      qrData.paymentStatus = "Pending";
      await qrData.save();
    }

    res.render("userDetails", { qrData });

  } catch (error) {
    console.error(error);
    res.status(500).send("Error");
  }
});


// UNPARK ROUTE
router.post("/unpark/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;
    const qrData = await QRData.findOne({ userId });

    if (!qrData) {
      return res.status(404).send("User not found");
    }

    if (qrData.status === "Parked") {

      qrData.unparkedAt = new Date();

      // Calculate duration in minutes
      const durationMinutes = Math.ceil(
        (qrData.unparkedAt - qrData.parkedAt) / 60000
      );

      // Example: ₹10 per hour
      const hours = Math.ceil(durationMinutes / 60);
      qrData.parkingFee = hours * 10;

      qrData.status = "Not Parked";
      qrData.paymentStatus = "Paid";

      await qrData.save();
    }

    res.redirect(`/user/${userId}`);

  } catch (error) {
    console.error(error);
    res.status(500).send("Error");
  }
});

module.exports = router;
