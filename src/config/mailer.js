const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  secure: false, // true for port 465, false for 587 (TLS)
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

/**
 * Send an email.
 * @param {Object} options
 * @param {string|string[]} options.to      - Recipient(s)
 * @param {string}          options.subject - Email subject
 * @param {string}          options.html    - HTML body
 */
const sendMail = async ({ to, subject, html }) => {
  try {
    await transporter.sendMail({
      from: `"${process.env.COMPANY_NAME}" <${process.env.MAIL_USER}>`,
      to: Array.isArray(to) ? to.join(", ") : to,
      subject,
      html,
    });
  } catch (error) {
    // Log the error but do NOT crash the request — mail failure is non-critical
    console.error("Mail send error:", error.message);
  }
};

module.exports = { sendMail };
