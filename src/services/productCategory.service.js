const { getImageUrl } = require("../middlewares/upload");
const slugify = require("slugify");
const ProductCategory = require("../models/productCategory.model");
const CustomError = require("../exceptions/CustomError");

const createProductCategory = async (data, file) => {
  const { category_name, short_description, is_active } = data;

  const slug = slugify(category_name, { lower: true, strict: true });

  const existing = await ProductCategory.findOne({ slug });
  if (existing) {
    throw new CustomError("Product category with this name already exists", 400);
  }

  const image = file ? getImageUrl(file) : null;

  const category = await ProductCategory.create({
    category_name,
    slug,
    short_description,
    image,
    is_active: is_active !== undefined ? is_active : true,
  });

  return category;
};

const updateProductCategory = async (id, data, file) => {
  const category = await ProductCategory.findById(id);
  if (!category) {
    throw new CustomError("Product category not found", 404);
  }

  const { category_name, short_description, is_active } = data;

  if (category_name && category_name !== category.category_name) {
    const slug = slugify(category_name, { lower: true, strict: true });
    const existing = await ProductCategory.findOne({ slug, _id: { $ne: id } });
    if (existing) {
      throw new CustomError("Product category with this name already exists", 400);
    }
    category.slug = slug;
    category.category_name = category_name;
  }

  if (short_description !== undefined) category.short_description = short_description;
  if (is_active !== undefined) category.is_active = is_active;
  if (file) category.image = getImageUrl(file);

  await category.save();
  return category;
};

const deleteProductCategory = async (id) => {
  const category = await ProductCategory.findById(id);
  if (!category) {
    throw new CustomError("Product category not found", 404);
  }
  await ProductCategory.findByIdAndDelete(id);
  return true;
};

const getAllProductCategories = async (query) => {
  const filter = {};
  if (query.is_active !== undefined) {
    filter.is_active = query.is_active === "true";
  }
  const categories = await ProductCategory.find(filter).sort({ createdAt: -1 });
  return categories;
};

const getProductCategoryById = async (id) => {
  const category = await ProductCategory.findById(id);
  if (!category) {
    throw new CustomError("Product category not found", 404);
  }
  return category;
};

const changeProductCategoryStatus = async (id) => {
  const category = await ProductCategory.findById(id);
  if (!category) {
    throw new CustomError("Product category not found", 404);
  }
  category.is_active = !category.is_active;
  await category.save();
  return category;
};

module.exports = {
  createProductCategory,
  updateProductCategory,
  deleteProductCategory,
  getAllProductCategories,
  getProductCategoryById,
  changeProductCategoryStatus,
};
