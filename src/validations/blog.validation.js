const { body } = require("express-validator");

const createBlogValidation = [
  body("blog_category_id")
    .notEmpty().withMessage("Blog category is required")
    .isMongoId().withMessage("Invalid blog category ID"),
  body("title")
    .notEmpty().withMessage("Title is required")
    .isString().withMessage("Title must be a string"),
];

const updateBlogValidation = [
  body("blog_category_id")
    .optional()
    .isMongoId().withMessage("Invalid blog category ID"),
  body("title")
    .optional()
    .isString().withMessage("Title must be a string"),
];

module.exports = { createBlogValidation, updateBlogValidation };
