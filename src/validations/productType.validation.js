const { body } = require("express-validator");

const createProductTypeValidation = [
  body("product_category_id")
    .notEmpty().withMessage("Product category is required")
    .isMongoId().withMessage("Invalid product category ID"),
  body("type_name")
    .notEmpty().withMessage("Type name is required")
    .isString().withMessage("Type name must be a string"),
];

const updateProductTypeValidation = [
  body("product_category_id")
    .optional()
    .isMongoId().withMessage("Invalid product category ID"),
  body("type_name")
    .optional()
    .isString().withMessage("Type name must be a string"),
];

module.exports = { createProductTypeValidation, updateProductTypeValidation };
