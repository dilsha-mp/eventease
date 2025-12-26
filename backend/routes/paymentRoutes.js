const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");
const auth = require("../middleware/authMiddleware");

// Create Payment
router.post("/", auth, async (req, res) => {
  const payment = await Payment.create(req.body);
  res.json(payment);
});

// Get Payments (Admin)
router.get("/", auth, async (req, res) => {
  const payments = await Payment.find();
  res.json(payments);
});

module.exports = router;
