const multer = require("multer");
const path = require("path");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");
const CustomError = require("../exceptions/CustomError");

// -------------------- Helpers --------------------

// Generate unique public_id (no extension — Cloudinary handles that): <prefix>_<6-digit-random>
const generateUniqueFilename = (originalName, prefix) => {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  const baseName = prefix.toLowerCase().replace(/[^a-z0-9]/g, "-");
  return `${baseName}_${randomNum}`;
};

// Image filter: only jpg, jpeg, png, webp, gif
const imageFilter = (req, file, cb) => {
  const allowedExt = [".jpg", ".jpeg", ".png", ".webp", ".gif"];
  const ext = path.extname(file.originalname).toLowerCase();
  if (!allowedExt.includes(ext)) {
    return cb(
      new CustomError("Only .jpg, .jpeg, .png, .webp, and .gif formats are allowed", 400),
      false
    );
  }
  cb(null, true);
};

// -------------------- Storage Factory --------------------

// createStorage("products/categories", "category")
// → uploads to Cloudinary folder: seeds-grains/products/categories
const createStorage = (destination, prefix) => {
  return new CloudinaryStorage({
    cloudinary,
    params: async (req, file) => ({
      folder: `seeds-grains/${destination}`,
      public_id: generateUniqueFilename(file.originalname, prefix),
      allowed_formats: ["jpg", "jpeg", "png", "webp", "gif"],
      resource_type: "image",
    }),
  });
};

// -------------------- Upload Factory --------------------

// createUpload("products/categories", "category")
// → saves to Cloudinary folder: seeds-grains/products/categories
const createUpload = (destination, prefix = "file") => {
  return multer({
    storage: createStorage(destination, prefix),
    fileFilter: imageFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  });
};

// -------------------- URL Helper --------------------

// With CloudinaryStorage, multer already gives back the fully-qualified,
// publicly accessible HTTPS URL on `file.path` — nothing to transform.
// file.path     : "https://res.cloudinary.com/<cloud_name>/image/upload/v.../seeds-grains/products/categories/category_753639.jpg"
// returns        : the same URL, stored directly in the DB
// Frontend       : already handles full URLs as-is in utils/imageUrl.js — no change needed there
const getImageUrl = (file) => {
  if (!file) return null;
  return file.path;
};

module.exports = { createUpload, getImageUrl };
