const blogService = require("../services/blog.service");

const createBlog = async (req, res, next) => {
  try {
    const blog = await blogService.createBlog(req.body, req.file);
    return res.status(201).json({
      success: true,
      message: "Blog created successfully",
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

const updateBlog = async (req, res, next) => {
  try {
    const blog = await blogService.updateBlog(req.params.id, req.body, req.file);
    return res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

const deleteBlog = async (req, res, next) => {
  try {
    await blogService.deleteBlog(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const getAllBlogs = async (req, res, next) => {
  try {
    const blogs = await blogService.getAllBlogs(req.query);
    return res.status(200).json({
      success: true,
      message: "Blogs fetched successfully",
      data: blogs,
    });
  } catch (error) {
    next(error);
  }
};

const getBlogById = async (req, res, next) => {
  try {
    const blog = await blogService.getBlogById(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Blog fetched successfully",
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

const getFeaturedBlogs = async (req, res, next) => {
  try {
    const blogs = await blogService.getFeaturedBlogs();
    return res.status(200).json({
      success: true,
      message: "Featured blogs fetched successfully",
      data: blogs,
    });
  } catch (error) {
    next(error);
  }
};

const getBlogsByCategory = async (req, res, next) => {
  try {
    const blogs = await blogService.getBlogsByCategory(req.params.categoryId, req.query);
    return res.status(200).json({
      success: true,
      message: "Blogs fetched successfully",
      data: blogs,
    });
  } catch (error) {
    next(error);
  }
};

const searchBlogs = async (req, res, next) => {
  try {
    const blogs = await blogService.searchBlogs(req.query);
    return res.status(200).json({
      success: true,
      message: "Blogs fetched successfully",
      data: blogs,
    });
  } catch (error) {
    next(error);
  }
};

const changeBlogStatus = async (req, res, next) => {
  try {
    const blog = await blogService.changeBlogStatus(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Blog status updated successfully",
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBlog,
  updateBlog,
  deleteBlog,
  getAllBlogs,
  getBlogById,
  getFeaturedBlogs,
  getBlogsByCategory,
  searchBlogs,
  changeBlogStatus,
};
