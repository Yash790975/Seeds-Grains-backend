const welcomeAdminTemplate = ({ name, email, tempPassword }) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
      .wrapper { max-width: 580px; margin: 30px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
      .header { background: #1a6b3a; padding: 24px 32px; }
      .header h1 { color: #ffffff; margin: 0; font-size: 20px; }
      .body { padding: 32px; color: #333; font-size: 15px; line-height: 1.7; }
      .creds-box { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 20px 24px; margin: 20px 0; }
      .creds-box p { margin: 6px 0; font-size: 14px; }
      .creds-box strong { color: #1a6b3a; }
      .warning { background: #fff7ed; border-left: 4px solid #f97316; padding: 12px 16px; border-radius: 4px; font-size: 13px; color: #7c2d12; margin-top: 16px; }
      .footer { background: #f4f4f4; text-align: center; padding: 16px; font-size: 12px; color: #999; }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <div class="header">
        <h1>👋 Welcome to the Admin Panel</h1>
      </div>
      <div class="body">
        <p>Hello <strong>${name}</strong>,</p>
        <p>Your admin account has been created for the <strong>${process.env.COMPANY_NAME}</strong> Admin Panel. Here are your login credentials:</p>
        <div class="creds-box">
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Temporary Password:</strong> ${tempPassword}</p>
          <p><strong>Admin Panel URL:</strong> <a href="#" style="color:#1a6b3a;">Admin Panel</a></p>
        </div>
        <div class="warning">
          ⚠️ Please login and change your password immediately for security purposes.
        </div>
        <p style="margin-top:24px;">Regards,<br /><strong>${process.env.COMPANY_NAME} Team</strong></p>
      </div>
      <div class="footer">${process.env.COMPANY_NAME} &bull; This is an automated security email</div>
    </div>
  </body>
  </html>
  `;
};

const adminOtpTemplate = ({ name, otp, expiresMinutes }) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
      .wrapper { max-width: 560px; margin: 30px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
      .header { background: #1a6b3a; padding: 24px 32px; }
      .header h1 { color: #ffffff; margin: 0; font-size: 20px; }
      .body { padding: 32px; color: #333; font-size: 15px; line-height: 1.7; }
      .otp-box { background: #f0fdf4; border: 2px dashed #1a6b3a; border-radius: 8px; text-align: center; padding: 24px; margin: 24px 0; }
      .otp-code { font-size: 42px; font-weight: 800; letter-spacing: 10px; color: #1a6b3a; }
      .otp-note { font-size: 13px; color: #666; margin-top: 8px; }
      .warning { background: #fff7ed; border-left: 4px solid #f97316; padding: 12px 16px; border-radius: 4px; font-size: 13px; color: #7c2d12; margin-top: 16px; }
      .footer { background: #f4f4f4; text-align: center; padding: 16px; font-size: 12px; color: #999; }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <div class="header">
        <h1>🔐 Password Reset OTP</h1>
      </div>
      <div class="body">
        <p>Hello <strong>${name}</strong>,</p>
        <p>We received a request to reset the password for your <strong>${process.env.COMPANY_NAME}</strong> Admin Panel account. Use the OTP below:</p>
        <div class="otp-box">
          <div class="otp-code">${otp}</div>
          <div class="otp-note">This OTP is valid for <strong>${expiresMinutes} minutes</strong>. Do not share it with anyone.</div>
        </div>
        <div class="warning">
          ⚠️ If you did not request a password reset, please ignore this email. Your account remains secure.
        </div>
        <p style="margin-top:24px;">Regards,<br /><strong>${process.env.COMPANY_NAME} Team</strong></p>
      </div>
      <div class="footer">${process.env.COMPANY_NAME} &bull; This is an automated security email</div>
    </div>
  </body>
  </html>
  `;
};

module.exports = { welcomeAdminTemplate, adminOtpTemplate };
