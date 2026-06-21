/**
 * Email sent TO the company when someone submits a quote request.
 */
const requestQuoteAdminTemplate = ({
  customer_name,
  company_name,
  email,
  mobile,
  country,
  quantity_required,
  message,
  product,
}) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
      .wrapper { max-width: 620px; margin: 30px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
      .header { background: #b45309; padding: 24px 32px; }
      .header h1 { color: #ffffff; margin: 0; font-size: 20px; }
      .section-title { font-size: 13px; font-weight: 700; text-transform: uppercase; color: #b45309; margin: 24px 0 8px; letter-spacing: 0.5px; }
      .body { padding: 32px; }
      .info-table { width: 100%; border-collapse: collapse; margin: 0; }
      .info-table td { padding: 10px 12px; border-bottom: 1px solid #f0f0f0; font-size: 14px; }
      .info-table td:first-child { font-weight: 600; color: #555; width: 38%; }
      .product-box { background: #fffbeb; border: 1px solid #fde68a; border-radius: 6px; padding: 14px 18px; margin: 8px 0 0; font-size: 14px; }
      .product-box .product-name { font-size: 16px; font-weight: 700; color: #92400e; }
      .message-box { background: #f8f8f8; border-left: 4px solid #b45309; padding: 14px 18px; border-radius: 4px; font-size: 14px; color: #333; line-height: 1.6; }
      .footer { background: #f4f4f4; text-align: center; padding: 16px; font-size: 12px; color: #999; }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <div class="header">
        <h1>📋 New Quote Request</h1>
      </div>
      <div class="body">

        <div class="section-title">Product Requested</div>
        <div class="product-box">
          <div class="product-name">${product.product_name}</div>
          ${product.product_code ? `<div style="color:#666; margin-top:4px; font-size:13px;">Code: ${product.product_code}</div>` : ""}
          ${quantity_required ? `<div style="margin-top:6px; font-size:14px;"><strong>Quantity Required:</strong> ${quantity_required}</div>` : ""}
        </div>

        <div class="section-title">Customer Details</div>
        <table class="info-table">
          <tr><td>Name</td><td>${customer_name}</td></tr>
          <tr><td>Email</td><td>${email}</td></tr>
          ${mobile ? `<tr><td>Mobile</td><td>${mobile}</td></tr>` : ""}
          ${company_name ? `<tr><td>Company</td><td>${company_name}</td></tr>` : ""}
          ${country ? `<tr><td>Country</td><td>${country}</td></tr>` : ""}
        </table>

        ${message ? `
        <div class="section-title">Message</div>
        <div class="message-box">${message}</div>
        ` : ""}

      </div>
      <div class="footer">${process.env.COMPANY_NAME} &bull; This is an automated notification</div>
    </div>
  </body>
  </html>
  `;
};

/**
 * Acknowledgement email sent TO the customer after they submit a quote request.
 */
const requestQuoteCustomerTemplate = ({ customer_name, product, quantity_required }) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
      .wrapper { max-width: 620px; margin: 30px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
      .header { background: #b45309; padding: 24px 32px; }
      .header h1 { color: #ffffff; margin: 0; font-size: 20px; }
      .body { padding: 32px; color: #333; font-size: 15px; line-height: 1.7; }
      .highlight { font-weight: 600; color: #b45309; }
      .summary-box { background: #fffbeb; border: 1px solid #fde68a; border-radius: 6px; padding: 16px 20px; margin: 20px 0; font-size: 14px; }
      .summary-box p { margin: 6px 0; }
      .footer { background: #f4f4f4; text-align: center; padding: 16px; font-size: 12px; color: #999; }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <div class="header">
        <h1>✅ Quote Request Received</h1>
      </div>
      <div class="body">
        <p>Dear <span class="highlight">${customer_name}</span>,</p>
        <p>Thank you for your interest in our products. We have received your quote request and our export team will review it and get back to you with the best pricing shortly.</p>

        <div class="summary-box">
          <p><strong>Product:</strong> ${product.product_name}</p>
          ${product.product_code ? `<p><strong>Product Code:</strong> ${product.product_code}</p>` : ""}
          ${quantity_required ? `<p><strong>Quantity Required:</strong> ${quantity_required}</p>` : ""}
        </div>

        <p>We typically respond within <strong>1–2 business days</strong>. If you need urgent assistance, please reply directly to this email.</p>
        <p>Warm regards,<br /><strong>${process.env.COMPANY_NAME}</strong></p>
      </div>
      <div class="footer">${process.env.COMPANY_NAME} &bull; This is an automated acknowledgement</div>
    </div>
  </body>
  </html>
  `;
};

module.exports = { requestQuoteAdminTemplate, requestQuoteCustomerTemplate };
