const productCategoryService = require("../services/productCategory.service");

const createProductCategory = async (req, res, next) => {
  try {
    const category = await productCategoryService.createProductCategory(req.body, req.file);
    return res.status(201).json({
      success: true,
      message: "Product category created successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

const updateProductCategory = async (req, res, next) => {
  try {
    const category = await productCategoryService.updateProductCategory(
      req.params.id,
      req.body,
      req.file
    );
    return res.status(200).json({
      success: true,
      message: "Product category updated successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

const deleteProductCategory = async (req, res, next) => {
  try {
    await productCategoryService.deleteProductCategory(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Product category deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const getAllProductCategories = async (req, res, next) => {
  try {
    const categories = await productCategoryService.getAllProductCategories(req.query);
    return res.status(200).json({
      success: true,
      message: "Product categories fetched successfully",
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

const getProductCategoryById = async (req, res, next) => {
  try {
    const category = await productCategoryService.getProductCategoryById(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Product category fetched successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

const changeProductCategoryStatus = async (req, res, next) => {
  try {
    const category = await productCategoryService.changeProductCategoryStatus(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Product category status updated successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProductCategory,
  updateProductCategory,
  deleteProductCategory,
  getAllProductCategories,
  getProductCategoryById,
  changeProductCategoryStatus,
};
