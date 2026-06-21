const { body } = require("express-validator");

const createProductValidation = [
  body("product_category_id")
    .notEmpty().withMessage("Product category is required")
    .isMongoId().withMessage("Invalid product category ID"),
  body("product_type_id")
    .notEmpty().withMessage("Product type is required")
    .isMongoId().withMessage("Invalid product type ID"),
  body("product_name")
    .notEmpty().withMessage("Product name is required")
    .isString().withMessage("Product name must be a string"),
];

const updateProductValidation = [
  body("product_category_id")
    .optional()
    .isMongoId().withMessage("Invalid product category ID"),
  body("product_type_id")
    .optional()
    .isMongoId().withMessage("Invalid product type ID"),
  body("product_name")
    .optional()
    .isString().withMessage("Product name must be a string"),
];

module.exports = { createProductValidation, updateProductValidation };
