const express = require("express");
const router = express.Router();
const adminController = require("../controllers/admin.controller");
const {
  addAdmin,
  updateAdmin,
  getAdminById,
  removeAdmin,
  verifyLogin,
  requestOTP,
  verifyOTP,
  changePassword,
} = require("../validations/admin.validation");
const validate = require("../middlewares/validate");

// ─── CRUD ──────────────────────────────────────────────────────────────────
router.post("/add", addAdmin, validate, adminController.add);
router.put("/update/:id", updateAdmin, validate, adminController.update);
router.get("/get-by-id/:id", getAdminById, validate, adminController.getById);
router.get("/get-all", adminController.getAll);
router.delete("/delete/:id", removeAdmin, validate, adminController.remove);

// ─── AUTH ──────────────────────────────────────────────────────────────────
router.post("/login", verifyLogin, validate, adminController.verifyLogin);

// ─── PASSWORD RESET (3-step flow) ──────────────────────────────────────────
// Step 1 — Enter email → OTP sent to email
router.post("/request-otp", requestOTP, validate, adminController.requestOTP);
// Step 2 — Submit OTP → verified in-memory
router.post("/verify-otp", verifyOTP, validate, adminController.verifyOTP);
// Step 3 — Submit email + OTP + newPassword → password changed
router.post("/change-password", changePassword, validate, adminController.changePassword);

module.exports = router;
