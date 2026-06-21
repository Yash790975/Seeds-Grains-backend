const productTypeService = require("../services/productType.service");

const createProductType = async (req, res, next) => {
  try {
    const productType = await productTypeService.createProductType(req.body, req.file);
    return res.status(201).json({
      success: true,
      message: "Product type created successfully",
      data: productType,
    });
  } catch (error) {
    next(error);
  }
};

const updateProductType = async (req, res, next) => {
  try {
    const productType = await productTypeService.updateProductType(
      req.params.id,
      req.body,
      req.file
    );
    return res.status(200).json({
      success: true,
      message: "Product type updated successfully",
      data: productType,
    });
  } catch (error) {
    next(error);
  }
};

const deleteProductType = async (req, res, next) => {
  try {
    await productTypeService.deleteProductType(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Product type deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const getAllProductTypes = async (req, res, next) => {
  try {
    const productTypes = await productTypeService.getAllProductTypes(req.query);
    return res.status(200).json({
      success: true,
      message: "Product types fetched successfully",
      data: productTypes,
    });
  } catch (error) {
    next(error);
  }
};

const getProductTypeById = async (req, res, next) => {
  try {
    const productType = await productTypeService.getProductTypeById(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Product type fetched successfully",
      data: productType,
    });
  } catch (error) {
    next(error);
  }
};

const getProductTypesByCategory = async (req, res, next) => {
  try {
    const productTypes = await productTypeService.getProductTypesByCategory(
      req.params.categoryId,
      req.query
    );
    return res.status(200).json({
      success: true,
      message: "Product types fetched successfully",
      data: productTypes,
    });
  } catch (error) {
    next(error);
  }
};

const changeProductTypeStatus = async (req, res, next) => {
  try {
    const productType = await productTypeService.changeProductTypeStatus(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Product type status updated successfully",
      data: productType,
    });
  } catch (error) {
    next(error);
  }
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
