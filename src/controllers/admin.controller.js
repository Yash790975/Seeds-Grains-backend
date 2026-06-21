const adminService = require("../services/admin.service");

// ─── ADD ───────────────────────────────────────────────────────────────────
const add = async (req, res, next) => {
  try {
    const admin = await adminService.add(req.body);
    return res.status(201).json({
      success: true,
      message: "Admin added successfully. Temporary password sent via email.",
      data: admin,
    });
  } catch (error) {
    next(error);
  }
};

// ─── UPDATE ────────────────────────────────────────────────────────────────
const update = async (req, res, next) => {
  try {
    const admin = await adminService.update(req.params.id, req.body);
    return res.status(200).json({
      success: true,
      message: "Admin updated successfully",
      data: admin,
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET BY ID ─────────────────────────────────────────────────────────────
const getById = async (req, res, next) => {
  try {
    const admin = await adminService.getById(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Admin fetched successfully",
      data: admin,
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET ALL ───────────────────────────────────────────────────────────────
const getAll = async (req, res, next) => {
  try {
    const admins = await adminService.getAll();
    return res.status(200).json({
      success: true,
      message: "Admins fetched successfully",
      data: admins,
    });
  } catch (error) {
    next(error);
  }
};

// ─── REMOVE ────────────────────────────────────────────────────────────────
const remove = async (req, res, next) => {
  try {
    await adminService.remove(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Admin deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// ─── LOGIN ─────────────────────────────────────────────────────────────────
const verifyLogin = async (req, res, next) => {
  try {
    const admin = await adminService.verifyLogin(req.body);
    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: admin,
    });
  } catch (error) {
    next(error);
  }
};

// ─── REQUEST OTP ───────────────────────────────────────────────────────────
const requestOTP = async (req, res, next) => {
  try {
    const message = await adminService.requestOTP(req.body);
    return res.status(200).json({
      success: true,
      message,
    });
  } catch (error) {
    next(error);
  }
};

// ─── VERIFY OTP ────────────────────────────────────────────────────────────
const verifyOTP = async (req, res, next) => {
  try {
    const message = await adminService.verifyOTP(req.body);
    return res.status(200).json({
      success: true,
      message,
    });
  } catch (error) {
    next(error);
  }
};

// ─── CHANGE PASSWORD ───────────────────────────────────────────────────────
const changePassword = async (req, res, next) => {
  try {
    const message = await adminService.changePassword(req.body);
    return res.status(200).json({
      success: true,
      message,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  add,
  update,
  getById,
  getAll,
  remove,
  verifyLogin,
  requestOTP,
  verifyOTP,
  changePassword,
};
