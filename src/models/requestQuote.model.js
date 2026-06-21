const mongoose = require("mongoose");
const { QuoteStatus } = require("../enums/status.enum");

const requestQuoteSchema = new mongoose.Schema(
  {
    product_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: [true, "Product is required"],
    },
    customer_name: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
    },
    company_name: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    mobile: {
      type: String,
      trim: true,
    },
    country: {
      type: String,
      trim: true,
    },
    quantity_required: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: Object.values(QuoteStatus),
      default: QuoteStatus.PENDING,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("RequestQuote", requestQuoteSchema);
