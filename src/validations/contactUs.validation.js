const { body } = require("express-validator");

const createContactValidation = [
  body("name")
    .notEmpty().withMessage("Name is required"),
  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Please provide a valid email"),
  body("message")
    .notEmpty().withMessage("Message is required"),
];

const changeContactStatusValidation = [
  body("status")
    .notEmpty().withMessage("Status is required")
    .isIn(["Pending", "Contacted", "Closed"]).withMessage("Invalid status value"),
];

module.exports = { createContactValidation, changeContactStatusValidation };
