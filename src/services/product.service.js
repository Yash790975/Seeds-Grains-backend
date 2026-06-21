const { getImageUrl } = require("../middlewares/upload");
const slugify = require("slugify");
const Product = require("../models/product.model");
const ProductCategory = require("../models/productCategory.model");
const ProductType = require("../models/productType.model");
const CustomError = require("../exceptions/CustomError");

const populateProduct = (query) => {
  return query.populate("product_category_id").populate("product_type_id");
};

const createProduct = async (data, files) => {
  const {
    product_category_id,
    product_type_id,
    product_name,
    product_code,
    description,
    specifications,
    applications,
    packaging_options,
    seo_title,
    seo_description,
    is_featured,
    is_active,
  } = data;

  const category = await ProductCategory.findById(product_category_id);
  if (!category) throw new CustomError("Product category not found", 404);

  const productType = await ProductType.findById(product_type_id);
  if (!productType) throw new CustomError("Product type not found", 404);

  const slug = slugify(product_name, { lower: true, strict: true });
  const existing = await Product.findOne({ slug });
  if (existing) throw new CustomError("Product with this name already exists", 400);

  let images = [];
  let featured_image = null;

  if (files) {
    if (files.images) {
      images = files.images.map((f) => getImageUrl(f));
    }
    if (files.featured_image) {
      featured_image = getImageUrl(files.featured_image[0]);
    }
  }

  const parsedSpecifications =
    typeof specifications === "string" ? JSON.parse(specifications) : specifications || [];
  const parsedApplications =
    typeof applications === "string" ? JSON.parse(applications) : applications || [];
  const parsedPackagingOptions =
    typeof packaging_options === "string"
      ? JSON.parse(packaging_options)
      : packaging_options || [];

  const product = await Product.create({
    product_category_id,
    product_type_id,
    product_name,
    slug,
    product_code,
    description,
    specifications: parsedSpecifications,
    applications: parsedApplications,
    packaging_options: parsedPackagingOptions,
    images,
    featured_image,
    seo_title,
    seo_description,
    is_featured: is_featured !== undefined ? is_featured : false,
    is_active: is_active !== undefined ? is_active : true,
  });

  return await populateProduct(Product.findById(product._id));
};

const updateProduct = async (id, data, files) => {
  const product = await Product.findById(id);
  if (!product) throw new CustomError("Product not found", 404);

  const {
    product_category_id,
    product_type_id,
    product_name,
    product_code,
    description,
    specifications,
    applications,
    packaging_options,
    seo_title,
    seo_description,
    is_featured,
    is_active,
  } = data;

  if (product_category_id) {
    const category = await ProductCategory.findById(product_category_id);
    if (!category) throw new CustomError("Product category not found", 404);
    product.product_category_id = product_category_id;
  }

  if (product_type_id) {
    const productType = await ProductType.findById(product_type_id);
    if (!productType) throw new CustomError("Product type not found", 404);
    product.product_type_id = product_type_id;
  }

  if (product_name && product_name !== product.product_name) {
    const slug = slugify(product_name, { lower: true, strict: true });
    const existing = await Product.findOne({ slug, _id: { $ne: id } });
    if (existing) throw new CustomError("Product with this name already exists", 400);
    product.slug = slug;
    product.product_name = product_name;
  }

  if (product_code !== undefined) product.product_code = product_code;
  if (description !== undefined) product.description = description;
  if (seo_title !== undefined) product.seo_title = seo_title;
  if (seo_description !== undefined) product.seo_description = seo_description;
  if (is_featured !== undefined) product.is_featured = is_featured;
  if (is_active !== undefined) product.is_active = is_active;

  if (specifications !== undefined) {
    product.specifications =
      typeof specifications === "string" ? JSON.parse(specifications) : specifications;
  }
  if (applications !== undefined) {
    product.applications =
      typeof applications === "string" ? JSON.parse(applications) : applications;
  }
  if (packaging_options !== undefined) {
    product.packaging_options =
      typeof packaging_options === "string" ? JSON.parse(packaging_options) : packaging_options;
  }

  if (files) {
    if (files.images) {
      product.images = files.images.map((f) => getImageUrl(f));
    }
    if (files.featured_image) {
      product.featured_image = getImageUrl(files.featured_image[0]);
    }
  }

  await product.save();
  return await populateProduct(Product.findById(id));
};

const deleteProduct = async (id) => {
  const product = await Product.findById(id);
  if (!product) throw new CustomError("Product not found", 404);
  await Product.findByIdAndDelete(id);
  return true;
};

const getAllProducts = async (query) => {
  const filter = {};
  if (query.is_active !== undefined) filter.is_active = query.is_active === "true";
  const products = await populateProduct(
    Product.find(filter).sort({ createdAt: -1 })
  );
  return products;
};

const getProductById = async (id) => {
  const product = await populateProduct(Product.findById(id));
  if (!product) throw new CustomError("Product not found", 404);
  return product;
};

const getProductsByCategory = async (categoryId, query) => {
  const filter = { product_category_id: categoryId };
  if (query.is_active !== undefined) filter.is_active = query.is_active === "true";
  const products = await populateProduct(Product.find(filter).sort({ createdAt: -1 }));
  return products;
};

const getProductsByType = async (typeId, query) => {
  const filter = { product_type_id: typeId };
  if (query.is_active !== undefined) filter.is_active = query.is_active === "true";
  const products = await populateProduct(Product.find(filter).sort({ createdAt: -1 }));
  return products;
};

const getFeaturedProducts = async () => {
  const products = await populateProduct(
    Product.find({ is_featured: true, is_active: true }).sort({ createdAt: -1 })
  );
  return products;
};

module.exports = {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  getProductsByCategory,
  getProductsByType,
  getFeaturedProducts,
};
