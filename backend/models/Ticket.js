const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  type: String,
  price: Number,
  quantity: Number
});

module.exports = mongoose.model("Ticket", ticketSchema);
