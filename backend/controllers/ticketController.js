const Ticket = require("../models/Ticket");

exports.createTicket = async (req, res) => {
  const ticket = await Ticket.create(req.body);
  res.status(201).json(ticket);
};

exports.getTicketsByEvent = async (req, res) => {
  const tickets = await Ticket.find({ eventId: req.params.eventId });
  res.json(tickets);
};
