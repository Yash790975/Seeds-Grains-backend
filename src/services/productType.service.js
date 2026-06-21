const { getImageUrl } = require("../middlewares/upload");
const slugify = require("slugify");
const ProductType = require("../models/productType.model");
const ProductCategory = require("../models/productCategory.model");
const CustomError = require("../exceptions/CustomError");

const createProductType = async (data, file) => {
  const { product_category_id, type_name, short_description, is_active } = data;

  const category = await ProductCategory.findById(product_category_id);
  if (!category) {
    throw new CustomError("Product category not found", 404);
  }

  const slug = slugify(type_name, { lower: true, strict: true });

  const existing = await ProductType.findOne({ slug });
  if (existing) {
    throw new CustomError("Product type with this name already exists", 400);
  }

  const image = file ? getImageUrl(file) : null;

  const productType = await ProductType.create({
    product_category_id,
    type_name,
    slug,
    short_description,
    image,
    is_active: is_active !== undefined ? is_active : true,
  });

  return await ProductType.findById(productType._id).populate("product_category_id");
};

const updateProductType = async (id, data, file) => {
  const productType = await ProductType.findById(id);
  if (!productType) {
    throw new CustomError("Product type not found", 404);
  }

  const { product_category_id, type_name, short_description, is_active } = data;

  if (product_category_id) {
    const category = await ProductCategory.findById(product_category_id);
    if (!category) {
      throw new CustomError("Product category not found", 404);
    }
    productType.product_category_id = product_category_id;
  }

  if (type_name && type_name !== productType.type_name) {
    const slug = slugify(type_name, { lower: true, strict: true });
    const existing = await ProductType.findOne({ slug, _id: { $ne: id } });
    if (existing) {
      throw new CustomError("Product type with this name already exists", 400);
    }
    productType.slug = slug;
    productType.type_name = type_name;
  }

  if (short_description !== undefined) productType.short_description = short_description;
  if (is_active !== undefined) productType.is_active = is_active;
  if (file) productType.image = getImageUrl(file);

  await productType.save();
  return await ProductType.findById(id).populate("product_category_id");
};

const deleteProductType = async (id) => {
  const productType = await ProductType.findById(id);
  if (!productType) {
    throw new CustomError("Product type not found", 404);
  }
  await ProductType.findByIdAndDelete(id);
  return true;
};

const getAllProductTypes = async (query) => {
  const filter = {};
  if (query.is_active !== undefined) {
    filter.is_active = query.is_active === "true";
  }
  const productTypes = await ProductType.find(filter)
    .populate("product_category_id")
    .sort({ createdAt: -1 });
  return productTypes;
};

const getProductTypeById = async (id) => {
  const productType = await ProductType.findById(id).populate("product_category_id");
  if (!productType) {
    throw new CustomError("Product type not found", 404);
  }
  return productType;
};

const getProductTypesByCategory = async (categoryId, query) => {
  const filter = { product_category_id: categoryId };
  if (query.is_active !== undefined) {
    filter.is_active = query.is_active === "true";
  }
  const productTypes = await ProductType.find(filter)
    .populate("product_category_id")
    .sort({ createdAt: -1 });
  return productTypes;
};

const changeProductTypeStatus = async (id) => {
  const productType = await ProductType.findById(id);
  if (!productType) {
    throw new CustomError("Product type not found", 404);
  }
  productType.is_active = !productType.is_active;
  await productType.save();
  return productType;
};

module.exports = {
  createProductType,
  updateProductType,
  deleteProductType,
  getAllProductTypes,
  getProductTypeById,
  getProductTypesByCategory,
  changeProductTypeStatus,
};
