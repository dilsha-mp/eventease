const Review = require("../models/Review");

exports.createReview = async (req, res) => {
  const review = await Review.create({
    ...req.body,
    userId: req.user.id
  });
  res.status(201).json(review);
};

exports.getReviewsByEvent = async (req, res) => {
  const reviews = await Review.find({ eventId: req.params.eventId });
  res.json(reviews);
};
