const Admin = require("../models/admin.model");
const CustomError = require("../exceptions/CustomError");
const { encryptPassword, decryptPassword, generateAdminKey } = require("../utils/encryption");
const { sendMail } = require("../config/mailer");
const { welcomeAdminTemplate, adminOtpTemplate } = require("../config/mailTemplates/admin.template");

// ─────────────────────────────────────────────
// In-memory OTP store  { email: { otp, expiresAt } }
// ─────────────────────────────────────────────
const otpStore = {};

const OTP_EXPIRES_MINUTES = Number(process.env.OTP_EXPIRES_MINUTES) || 5;

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// ─────────────────────────────────────────────
// ADD ADMIN
// ─────────────────────────────────────────────
const add = async (data) => {
  const { name, email, password, mobile } = data;

  const existing = await Admin.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new CustomError("Admin with this email already exists", 400);
  }

  // Auto-generate a unique per-admin key (used as encryption salt)
  const key = generateAdminKey();

  const encryptedPassword = encryptPassword(password, key);

  const admin = await Admin.create({
    name,
    email: email.toLowerCase(),
    password: encryptedPassword,
    key,
    mobile: mobile || null,
  });

  // Send welcome email with temp credentials
  await sendMail({
    to: admin.email,
    subject: `Welcome to ${process.env.COMPANY_NAME} Admin Panel`,
    html: welcomeAdminTemplate({ name, email: admin.email, tempPassword: password }),
  });

  // Never expose key or password in response
  const result = admin.toObject();
  delete result.password;
  delete result.key;

  return result;
};

// ─────────────────────────────────────────────
// UPDATE ADMIN
// ─────────────────────────────────────────────
const update = async (id, data) => {
  const admin = await Admin.findById(id);
  if (!admin) throw new CustomError("Admin not found", 404);

  const { name, email, password, mobile, isActive } = data;

  if (email && email.toLowerCase() !== admin.email) {
    const conflict = await Admin.findOne({ email: email.toLowerCase(), _id: { $ne: id } });
    if (conflict) throw new CustomError("Another admin with this email already exists", 400);
    admin.email = email.toLowerCase();
  }

  if (name) admin.name = name;
  if (mobile !== undefined) admin.mobile = mobile;
  if (isActive !== undefined) admin.isActive = isActive;
  if (password) admin.password = encryptPassword(password, admin.key);

  const updated = await admin.save();

  const result = updated.toObject();
  delete result.password;
  delete result.key;

  return result;
};

// ─────────────────────────────────────────────
// GET BY ID
// ─────────────────────────────────────────────
const getById = async (id) => {
  const admin = await Admin.findById(id).lean();
  if (!admin) throw new CustomError("Admin not found", 404);

  delete admin.password;
  delete admin.key;

  return admin;
};

// ─────────────────────────────────────────────
// GET ALL
// ─────────────────────────────────────────────
const getAll = async () => {
  const admins = await Admin.find().sort({ createdAt: -1 }).lean();
  return admins.map((admin) => {
    delete admin.password;
    delete admin.key;
    return admin;
  });
};

// ─────────────────────────────────────────────
// REMOVE ADMIN
// ─────────────────────────────────────────────
const remove = async (id) => {
  const admin = await Admin.findByIdAndDelete(id);
  if (!admin) throw new CustomError("Admin not found", 404);
  return true;
};

// ─────────────────────────────────────────────
// LOGIN  (no JWT — returns admin data directly)
// ─────────────────────────────────────────────
const verifyLogin = async ({ email, password }) => {
  if (!email || !password) {
    throw new CustomError("Email and password are required", 400);
  }

  const admin = await Admin.findOne({ email: email.toLowerCase() }).lean();
  if (!admin) throw new CustomError("Invalid email or password", 401);

  if (!admin.isActive) throw new CustomError("Admin account is deactivated", 403);

  const decryptedPassword = decryptPassword(admin.password, admin.key);
  if (decryptedPassword !== password) {
    throw new CustomError("Invalid email or password", 401);
  }

  const result = { ...admin };
  delete result.password;
  delete result.key;

  return result;
};

// ─────────────────────────────────────────────
// REQUEST OTP  (step 1 of password reset)
// ─────────────────────────────────────────────
const requestOTP = async ({ email }) => {
  const admin = await Admin.findOne({ email: email.toLowerCase() }).lean();
  if (!admin) throw new CustomError("No admin is registered with this email address", 404);

  if (!admin.isActive) throw new CustomError("Admin account is deactivated", 403);

  const otp = generateOTP();
  otpStore[email.toLowerCase()] = {
    otp,
    expiresAt: Date.now() + OTP_EXPIRES_MINUTES * 60 * 1000,
  };

  await sendMail({
    to: email,
    subject: `Password Reset OTP — ${process.env.COMPANY_NAME} Admin Panel`,
    html: adminOtpTemplate({ name: admin.name, otp, expiresMinutes: OTP_EXPIRES_MINUTES }),
  });

  return `OTP has been sent successfully to the email: ${email}`;
};

// ─────────────────────────────────────────────
// VERIFY OTP  (step 2 of password reset)
// ─────────────────────────────────────────────
const verifyOTP = async ({ email, otp }) => {
  const record = otpStore[email.toLowerCase()];

  if (!record) {
    throw new CustomError("OTP not found. Please request a new one.", 400);
  }
  if (record.expiresAt < Date.now()) {
    delete otpStore[email.toLowerCase()];
    throw new CustomError("OTP has expired. Please request a new one.", 400);
  }
  if (record.otp !== otp.toString()) {
    throw new CustomError("Invalid OTP. Please try again.", 400);
  }

  return `OTP has been successfully verified for the email: ${email}`;
};

// ─────────────────────────────────────────────
// CHANGE PASSWORD  (step 3 — email + otp + newPassword)
// ─────────────────────────────────────────────
const changePassword = async ({ email, otp, newPassword }) => {
  const record = otpStore[email.toLowerCase()];

  if (!record) {
    throw new CustomError("OTP not found. Please request a new one.", 400);
  }
  if (record.expiresAt < Date.now()) {
    delete otpStore[email.toLowerCase()];
    throw new CustomError("OTP has expired. Please request a new one.", 400);
  }
  if (record.otp !== otp.toString()) {
    throw new CustomError("Invalid OTP. Please try again.", 400);
  }

  const admin = await Admin.findOne({ email: email.toLowerCase() });
  if (!admin) throw new CustomError("Admin not found with this email address", 404);

  admin.password = encryptPassword(newPassword, admin.key);
  await admin.save();

  // Clear OTP after successful password change
  delete otpStore[email.toLowerCase()];

  return "Password has been changed successfully.";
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
