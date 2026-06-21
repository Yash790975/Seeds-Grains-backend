const { body, param } = require("express-validator");

// ─── ADD ADMIN ─────────────────────────────────────────────────────────────
const addAdmin = [
  body("name")
    .notEmpty().withMessage("Admin name is required")
    .isString().withMessage("Name must be a string"),
  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email format"),
  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("mobile")
    .optional({ nullable: true })
    .matches(/^[0-9]{10}$/).withMessage("Mobile must be a valid 10-digit number"),
];

// ─── UPDATE ADMIN ──────────────────────────────────────────────────────────
const updateAdmin = [
  param("id")
    .notEmpty().withMessage("Admin ID is required")
    .isMongoId().withMessage("Invalid admin ID"),
  body("name")
    .optional()
    .isString().withMessage("Name must be a string"),
  body("email")
    .optional()
    .isEmail().withMessage("Invalid email format"),
  body("password")
    .optional()
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("mobile")
    .optional({ nullable: true })
    .matches(/^[0-9]{10}$/).withMessage("Mobile must be a valid 10-digit number"),
  body("isActive")
    .optional()
    .isBoolean().withMessage("isActive must be true or false"),
];

// ─── GET BY ID ─────────────────────────────────────────────────────────────
const getAdminById = [
  param("id")
    .notEmpty().withMessage("Admin ID is required")
    .isMongoId().withMessage("Invalid admin ID"),
];

// ─── REMOVE ADMIN ──────────────────────────────────────────────────────────
const removeAdmin = [
  param("id")
    .notEmpty().withMessage("Admin ID is required")
    .isMongoId().withMessage("Invalid admin ID"),
];

// ─── LOGIN ─────────────────────────────────────────────────────────────────
const verifyLogin = [
  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email format"),
  body("password")
    .notEmpty().withMessage("Password is required"),
];

// ─── REQUEST OTP ───────────────────────────────────────────────────────────
const requestOTP = [
  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email format"),
];

// ─── VERIFY OTP ────────────────────────────────────────────────────────────
const verifyOTP = [
  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email format"),
  body("otp")
    .notEmpty().withMessage("OTP is required")
    .isNumeric().withMessage("OTP must be numeric")
    .isLength({ min: 6, max: 6 }).withMessage("OTP must be 6 digits"),
];

// ─── CHANGE PASSWORD  (email + otp + newPassword — no resetToken) ──────────
const changePassword = [
  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email format"),
  body("otp")
    .notEmpty().withMessage("OTP is required")
    .isNumeric().withMessage("OTP must be numeric")
    .isLength({ min: 6, max: 6 }).withMessage("OTP must be 6 digits"),
  body("newPassword")
    .notEmpty().withMessage("New password is required")
    .isLength({ min: 6 }).withMessage("New password must be at least 6 characters"),
];

module.exports = {
  addAdmin,
  updateAdmin,
  getAdminById,
  removeAdmin,
  verifyLogin,
  requestOTP,
  verifyOTP,
  changePassword,
};
