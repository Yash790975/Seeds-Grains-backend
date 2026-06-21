const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    product_category_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ProductCategory",
      required: [true, "Product category is required"],
    },
    product_type_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ProductType",
      required: [true, "Product type is required"],
    },
    product_name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    product_code: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    specifications: [
      {
        key: { type: String, trim: true },
        value: { type: String, trim: true },
      },
    ],
    applications: [{ type: String }],
    packaging_options: [{ type: String }],
    images: [{ type: String }],
    featured_image: {
      type: String,
      default: null,
    },
    seo_title: {
      type: String,
      trim: true,
    },
    seo_description: {
      type: String,
      trim: true,
    },
    is_featured: {
      type: Boolean,
      default: false,
    },
    is_active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
