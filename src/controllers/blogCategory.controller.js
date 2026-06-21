const blogCategoryService = require("../services/blogCategory.service");

const createBlogCategory = async (req, res, next) => {
  try {
    const category = await blogCategoryService.createBlogCategory(req.body, req.file);
    return res.status(201).json({
      success: true,
      message: "Blog category created successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

const updateBlogCategory = async (req, res, next) => {
  try {
    const category = await blogCategoryService.updateBlogCategory(
      req.params.id,
      req.body,
      req.file
    );
    return res.status(200).json({
      success: true,
      message: "Blog category updated successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

const deleteBlogCategory = async (req, res, next) => {
  try {
    await blogCategoryService.deleteBlogCategory(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Blog category deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const getAllBlogCategories = async (req, res, next) => {
  try {
    const categories = await blogCategoryService.getAllBlogCategories(req.query);
    return res.status(200).json({
      success: true,
      message: "Blog categories fetched successfully",
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

const getBlogCategoryById = async (req, res, next) => {
  try {
    const category = await blogCategoryService.getBlogCategoryById(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Blog category fetched successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

const changeBlogCategoryStatus = async (req, res, next) => {
  try {
    const category = await blogCategoryService.changeBlogCategoryStatus(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Blog category status updated successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBlogCategory,
  updateBlogCategory,
  deleteBlogCategory,
  getAllBlogCategories,
  getBlogCategoryById,
  changeBlogCategoryStatus,
};
