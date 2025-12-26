const Registration = require("../models/Registration");

exports.registerEvent = async (req, res) => {
  const registration = await Registration.create({
    userId: req.user.id,
    ...req.body,
  });
  res.status(201).json(registration);
};

exports.getUserRegistrations = async (req, res) => {
  const registrations = await Registration.find({ userId: req.user.id });
  res.json(registrations);
};
