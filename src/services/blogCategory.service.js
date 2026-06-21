const { getImageUrl } = require("../middlewares/upload");
const slugify = require("slugify");
const BlogCategory = require("../models/blogCategory.model");
const CustomError = require("../exceptions/CustomError");

const createBlogCategory = async (data, file) => {
  const { category_name, description, is_active } = data;

  const slug = slugify(category_name, { lower: true, strict: true });
  const existing = await BlogCategory.findOne({ slug });
  if (existing) throw new CustomError("Blog category with this name already exists", 400);

  const image = file ? getImageUrl(file) : null;

  const category = await BlogCategory.create({
    category_name,
    slug,
    description,
    image,
    is_active: is_active !== undefined ? is_active : true,
  });

  return category;
};

const updateBlogCategory = async (id, data, file) => {
  const category = await BlogCategory.findById(id);
  if (!category) throw new CustomError("Blog category not found", 404);

  const { category_name, description, is_active } = data;

  if (category_name && category_name !== category.category_name) {
    const slug = slugify(category_name, { lower: true, strict: true });
    const existing = await BlogCategory.findOne({ slug, _id: { $ne: id } });
    if (existing) throw new CustomError("Blog category with this name already exists", 400);
    category.slug = slug;
    category.category_name = category_name;
  }

  if (description !== undefined) category.description = description;
  if (is_active !== undefined) category.is_active = is_active;
  if (file) category.image = getImageUrl(file);

  await category.save();
  return category;
};

const deleteBlogCategory = async (id) => {
  const category = await BlogCategory.findById(id);
  if (!category) throw new CustomError("Blog category not found", 404);
  await BlogCategory.findByIdAndDelete(id);
  return true;
};

const getAllBlogCategories = async (query) => {
  const filter = {};
  if (query.is_active !== undefined) filter.is_active = query.is_active === "true";
  const categories = await BlogCategory.find(filter).sort({ createdAt: -1 });
  return categories;
};

const getBlogCategoryById = async (id) => {
  const category = await BlogCategory.findById(id);
  if (!category) throw new CustomError("Blog category not found", 404);
  return category;
};

const changeBlogCategoryStatus = async (id) => {
  const category = await BlogCategory.findById(id);
  if (!category) throw new CustomError("Blog category not found", 404);
  category.is_active = !category.is_active;
  await category.save();
  return category;
};

module.exports = {
  createBlogCategory,
  updateBlogCategory,
  deleteBlogCategory,
  getAllBlogCategories,
  getBlogCategoryById,
  changeBlogCategoryStatus,
};
