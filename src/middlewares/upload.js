const multer = require("multer");
const path = require("path");
const fs = require("fs");
const CustomError = require("../exceptions/CustomError");

// -------------------- Dynamic Root Path --------------------
// process.cwd() = the directory where `node` / `npm start` is run from (project root)
const PROJECT_ROOT = process.cwd();

// uploads/ folder sits at the same level as the project folder
const UPLOADS_ROOT = path.join(PROJECT_ROOT, "..", "uploads"); // local: one level above project root
// const UPLOADS_ROOT = path.join(PROJECT_ROOT, "uploads");   // main server: inside project root

// -------------------- Helpers --------------------

// Generate unique filename: <prefix>_<6-digit-random>.<ext>
const generateUniqueFilename = (originalName, prefix) => {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  const ext = path.extname(originalName).toLowerCase();
  const baseName = prefix.toLowerCase().replace(/[^a-z0-9]/g, "-");
  return `${baseName}_${randomNum}${ext}`;
};

// Create folder if it doesn't exist
const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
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

const createStorage = (destination, prefix) => {
  return multer.diskStorage({
    destination: (req, file, cb) => {
      const uploadPath = path.join(UPLOADS_ROOT, destination);
      ensureDir(uploadPath);
      cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
      cb(null, generateUniqueFilename(file.originalname, prefix));
    },
  });
};

// -------------------- Upload Factory --------------------

// createUpload("products/categories", "category")
// → saves to: uploads/products/categories/category_123456.jpg
const createUpload = (destination, prefix = "file") => {
  return multer({
    storage: createStorage(destination, prefix),
    fileFilter: imageFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  });
};

// -------------------- URL Helper --------------------

// Converts absolute disk path → relative URL path stored in DB
// file.path  : "D:/Yash/uploads/products/categories/category_753639.jpg"
// returns    : "uploads/products/categories/category_753639.jpg"
// Frontend   : `http://localhost:5000/${imageUrl}`  →  full accessible URL
const getImageUrl = (file) => {
  if (!file) return null;
  // Get just the part after UPLOADS_ROOT, forward-slash it
  const relative = path.relative(UPLOADS_ROOT, file.path).replace(/\\/g, "/");
  return `uploads/${relative}`;
};

module.exports = { createUpload, UPLOADS_ROOT, getImageUrl };
