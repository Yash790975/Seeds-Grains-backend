const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    blog_category_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BlogCategory",
      required: [true, "Blog category is required"],
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    short_description: {
      type: String,
      trim: true,
    },
    content: {
      type: String,
      trim: true,
    },
    thumbnail: {
      type: String,
      default: null,
    },
    tags: [{ type: String }],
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

module.exports = mongoose.model("Blog", blogSchema);
