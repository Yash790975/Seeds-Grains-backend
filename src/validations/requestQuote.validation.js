const { body } = require("express-validator");

const createRequestQuoteValidation = [
  body("product_id")
    .notEmpty().withMessage("Product is required")
    .isMongoId().withMessage("Invalid product ID"),
  body("customer_name")
    .notEmpty().withMessage("Customer name is required"),
  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Please provide a valid email"),
];

const changeStatusValidation = [
  body("status")
    .notEmpty().withMessage("Status is required")
    .isIn(["Pending", "Contacted", "Closed"]).withMessage("Invalid status value"),
];

module.exports = { createRequestQuoteValidation, changeStatusValidation };
