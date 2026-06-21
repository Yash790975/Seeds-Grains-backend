const crypto = require("crypto");

/*
  To generate ADMIN_ENCRYPTION_KEY, run in terminal:
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  
  The `key` field on each admin record is a unique 16-byte random hex string
  auto-generated on admin creation. It acts as a per-admin salt.

  Final AES key = sha256( ADMIN_ENCRYPTION_KEY + adminKey )
*/

const IV_LENGTH = 16;

const encryptPassword = (password, adminKey) => {
  const key = crypto
    .createHash("sha256")
    .update(process.env.ADMIN_ENCRYPTION_KEY + adminKey)
    .digest();

  const iv = crypto.randomBytes(IV_LENGTH);

  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  let encrypted = cipher.update(password, "utf8", "hex");
  encrypted += cipher.final("hex");

  // Store iv:encryptedText — IV is required for decryption
  return iv.toString("hex") + ":" + encrypted;
};

const decryptPassword = (encryptedPassword, adminKey) => {
  const [ivHex, encrypted] = encryptedPassword.split(":");
  const iv = Buffer.from(ivHex, "hex");

  const key = crypto
    .createHash("sha256")
    .update(process.env.ADMIN_ENCRYPTION_KEY + adminKey)
    .digest();

  const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
  let decrypted = decipher.update(encrypted, "hex", "utf8");
  decrypted += decipher.final("utf8");

  return decrypted;
};

// Generates a unique 16-byte hex key per admin
const generateAdminKey = () => crypto.randomBytes(16).toString("hex");

module.exports = { encryptPassword, decryptPassword, generateAdminKey };
