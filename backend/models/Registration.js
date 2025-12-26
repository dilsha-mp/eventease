const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket" },
  status: { type: String, default: "Confirmed" }
});

module.exports = mongoose.model("Registration", registrationSchema);
