const { body } = require("express-validator");

const createProductCategoryValidation = [
  body("category_name")
    .notEmpty().withMessage("Category name is required")
    .isString().withMessage("Category name must be a string"),
];

const updateProductCategoryValidation = [
  body("category_name")
    .optional()
    .isString().withMessage("Category name must be a string"),
];

module.exports = { createProductCategoryValidation, updateProductCategoryValidation };
