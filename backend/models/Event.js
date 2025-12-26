const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String
    },
    venue: {
      type: String,
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    organizerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    status: {
      type: String,
      enum: ["Upcoming", "Ongoing", "Completed"],
      default: "Upcoming"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
