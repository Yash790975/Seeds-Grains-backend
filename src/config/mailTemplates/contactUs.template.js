/**
 * Email sent TO the company when someone submits the Contact Us form.
 */
const contactUsAdminTemplate = ({ name, email, mobile, company_name, country, subject, message }) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
      .wrapper { max-width: 620px; margin: 30px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
      .header { background: #1a6b3a; padding: 24px 32px; }
      .header h1 { color: #ffffff; margin: 0; font-size: 20px; }
      .body { padding: 32px; }
      .body h2 { color: #1a6b3a; margin-top: 0; font-size: 18px; }
      .info-table { width: 100%; border-collapse: collapse; margin: 16px 0; }
      .info-table td { padding: 10px 12px; border-bottom: 1px solid #f0f0f0; font-size: 14px; }
      .info-table td:first-child { font-weight: 600; color: #555; width: 38%; }
      .message-box { background: #f8f8f8; border-left: 4px solid #1a6b3a; padding: 14px 18px; margin-top: 16px; border-radius: 4px; font-size: 14px; color: #333; line-height: 1.6; }
      .footer { background: #f4f4f4; text-align: center; padding: 16px; font-size: 12px; color: #999; }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <div class="header">
        <h1>📬 New Contact Enquiry</h1>
      </div>
      <div class="body">
        <h2>You have received a new contact enquiry</h2>
        <table class="info-table">
          <tr><td>Name</td><td>${name}</td></tr>
          <tr><td>Email</td><td>${email}</td></tr>
          ${mobile ? `<tr><td>Mobile</td><td>${mobile}</td></tr>` : ""}
          ${company_name ? `<tr><td>Company</td><td>${company_name}</td></tr>` : ""}
          ${country ? `<tr><td>Country</td><td>${country}</td></tr>` : ""}
          ${subject ? `<tr><td>Subject</td><td>${subject}</td></tr>` : ""}
        </table>
        <p style="font-weight:600; color:#555; margin-bottom:6px;">Message:</p>
        <div class="message-box">${message}</div>
      </div>
      <div class="footer">${process.env.COMPANY_NAME} &bull; This is an automated notification</div>
    </div>
  </body>
  </html>
  `;
};

/**
 * Acknowledgement email sent TO the customer after they submit the Contact Us form.
 */
const contactUsCustomerTemplate = ({ name, subject }) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
      .wrapper { max-width: 620px; margin: 30px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
      .header { background: #1a6b3a; padding: 24px 32px; }
      .header h1 { color: #ffffff; margin: 0; font-size: 20px; }
      .body { padding: 32px; color: #333; font-size: 15px; line-height: 1.7; }
      .highlight { font-weight: 600; color: #1a6b3a; }
      .footer { background: #f4f4f4; text-align: center; padding: 16px; font-size: 12px; color: #999; }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <div class="header">
        <h1>✅ We've Received Your Enquiry</h1>
      </div>
      <div class="body">
        <p>Dear <span class="highlight">${name}</span>,</p>
        <p>Thank you for reaching out to <strong>${process.env.COMPANY_NAME}</strong>. We have received your enquiry${subject ? ` regarding <em>"${subject}"</em>` : ""} and our team will get back to you shortly.</p>
        <p>We typically respond within <strong>1–2 business days</strong>.</p>
        <p>If you have any urgent requirements, feel free to reply to this email.</p>
        <p>Warm regards,<br /><strong>${process.env.COMPANY_NAME}</strong></p>
      </div>
      <div class="footer">${process.env.COMPANY_NAME} &bull; This is an automated acknowledgement</div>
    </div>
  </body>
  </html>
  `;
};

module.exports = { contactUsAdminTemplate, contactUsCustomerTemplate };
