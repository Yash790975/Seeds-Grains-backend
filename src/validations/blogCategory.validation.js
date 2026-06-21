const { body } = require("express-validator");

const createBlogCategoryValidation = [
  body("category_name")
    .notEmpty().withMessage("Category name is required")
    .isString().withMessage("Category name must be a string"),
];

const updateBlogCategoryValidation = [
  body("category_name")
    .optional()
    .isString().withMessage("Category name must be a string"),
];

module.exports = { createBlogCategoryValidation, updateBlogCategoryValidation };
