const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  registrationId: { type: mongoose.Schema.Types.ObjectId, ref: "Registration" },
  amount: Number,
  method: String,
  status: String
});

module.exports = mongoose.model("Payment", paymentSchema);
