const { body } = require("express-validator");

const createTeamMemberValidation = [
  body("name")
    .notEmpty().withMessage("Name is required")
    .isString().withMessage("Name must be a string"),
];

const updateTeamMemberValidation = [
  body("name")
    .optional()
    .isString().withMessage("Name must be a string"),
];

module.exports = { createTeamMemberValidation, updateTeamMemberValidation };
