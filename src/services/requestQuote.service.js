const { getImageUrl } = require("../middlewares/upload");
const RequestQuote = require("../models/requestQuote.model");
const Product = require("../models/product.model");
const CustomError = require("../exceptions/CustomError");
const { QuoteStatus } = require("../enums/status.enum");
const { sendMail } = require("../config/mailer");
const { requestQuoteAdminTemplate, requestQuoteCustomerTemplate } = require("../config/mailTemplates/requestQuote.template");

const createRequestQuote = async (data) => {
  const { product_id, customer_name, company_name, email, mobile, country, quantity_required, message } = data;

  const product = await Product.findById(product_id);
  if (!product) throw new CustomError("Product not found", 404);

  const quote = await RequestQuote.create({
    product_id,
    customer_name,
    company_name,
    email,
    mobile,
    country,
    quantity_required,
    message,
  });

  // 1. Notify the company
  await sendMail({
    to: process.env.COMPANY_MAIL,
    subject: `New Quote Request — ${product.product_name} from ${customer_name}`,
    html: requestQuoteAdminTemplate({ customer_name, company_name, email, mobile, country, quantity_required, message, product }),
  });

  // 2. Acknowledge the customer
  await sendMail({
    to: email,
    subject: `Your Quote Request Has Been Received — ${process.env.COMPANY_NAME}`,
    html: requestQuoteCustomerTemplate({ customer_name, product, quantity_required }),
  });

  return await RequestQuote.findById(quote._id).populate("product_id");
};

const updateRequestQuote = async (id, data) => {
  const quote = await RequestQuote.findById(id);
  if (!quote) throw new CustomError("Request quote not found", 404);

  const { customer_name, company_name, email, mobile, country, quantity_required, message, status } = data;

  if (customer_name !== undefined) quote.customer_name = customer_name;
  if (company_name !== undefined) quote.company_name = company_name;
  if (email !== undefined) quote.email = email;
  if (mobile !== undefined) quote.mobile = mobile;
  if (country !== undefined) quote.country = country;
  if (quantity_required !== undefined) quote.quantity_required = quantity_required;
  if (message !== undefined) quote.message = message;
  if (status !== undefined) {
    if (!Object.values(QuoteStatus).includes(status)) {
      throw new CustomError("Invalid status value", 400);
    }
    quote.status = status;
  }

  await quote.save();
  return await RequestQuote.findById(id).populate("product_id");
};

const deleteRequestQuote = async (id) => {
  const quote = await RequestQuote.findById(id);
  if (!quote) throw new CustomError("Request quote not found", 404);
  await RequestQuote.findByIdAndDelete(id);
  return true;
};

const getAllRequestQuotes = async (query) => {
  const filter = {};
  if (query.status) filter.status = query.status;
  const quotes = await RequestQuote.find(filter).populate("product_id").sort({ createdAt: -1 });
  return quotes;
};

const getRequestQuoteById = async (id) => {
  const quote = await RequestQuote.findById(id).populate("product_id");
  if (!quote) throw new CustomError("Request quote not found", 404);
  return quote;
};

const changeRequestQuoteStatus = async (id, status) => {
  const quote = await RequestQuote.findById(id);
  if (!quote) throw new CustomError("Request quote not found", 404);

  if (!Object.values(QuoteStatus).includes(status)) {
    throw new CustomError("Invalid status value", 400);
  }
  quote.status = status;
  await quote.save();
  return quote;
};

const getQuotesByProduct = async (productId) => {
  const quotes = await RequestQuote.find({ product_id: productId })
    .populate("product_id")
    .sort({ createdAt: -1 });
  return quotes;
};

module.exports = {
  createRequestQuote,
  updateRequestQuote,
  deleteRequestQuote,
  getAllRequestQuotes,
  getRequestQuoteById,
  changeRequestQuoteStatus,
  getQuotesByProduct,
};
