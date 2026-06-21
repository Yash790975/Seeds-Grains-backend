const { getImageUrl } = require("../middlewares/upload");
const slugify = require("slugify");
const Blog = require("../models/blog.model");
const BlogCategory = require("../models/blogCategory.model");
const CustomError = require("../exceptions/CustomError");

const createBlog = async (data, file) => {
  const {
    blog_category_id,
    title,
    short_description,
    content,
    tags,
    seo_title,
    seo_description,
    is_featured,
    is_active,
  } = data;

  const category = await BlogCategory.findById(blog_category_id);
  if (!category) throw new CustomError("Blog category not found", 404);

  const slug = slugify(title, { lower: true, strict: true });
  const existing = await Blog.findOne({ slug });
  if (existing) throw new CustomError("Blog with this title already exists", 400);

  const thumbnail = file ? getImageUrl(file) : null;
  const parsedTags = typeof tags === "string" ? JSON.parse(tags) : tags || [];

  const blog = await Blog.create({
    blog_category_id,
    title,
    slug,
    short_description,
    content,
    thumbnail,
    tags: parsedTags,
    seo_title,
    seo_description,
    is_featured: is_featured !== undefined ? is_featured : false,
    is_active: is_active !== undefined ? is_active : true,
  });

  return await Blog.findById(blog._id).populate("blog_category_id");
};

const updateBlog = async (id, data, file) => {
  const blog = await Blog.findById(id);
  if (!blog) throw new CustomError("Blog not found", 404);

  const {
    blog_category_id,
    title,
    short_description,
    content,
    tags,
    seo_title,
    seo_description,
    is_featured,
    is_active,
  } = data;

  if (blog_category_id) {
    const category = await BlogCategory.findById(blog_category_id);
    if (!category) throw new CustomError("Blog category not found", 404);
    blog.blog_category_id = blog_category_id;
  }

  if (title && title !== blog.title) {
    const slug = slugify(title, { lower: true, strict: true });
    const existing = await Blog.findOne({ slug, _id: { $ne: id } });
    if (existing) throw new CustomError("Blog with this title already exists", 400);
    blog.slug = slug;
    blog.title = title;
  }

  if (short_description !== undefined) blog.short_description = short_description;
  if (content !== undefined) blog.content = content;
  if (seo_title !== undefined) blog.seo_title = seo_title;
  if (seo_description !== undefined) blog.seo_description = seo_description;
  if (is_featured !== undefined) blog.is_featured = is_featured;
  if (is_active !== undefined) blog.is_active = is_active;
  if (tags !== undefined) blog.tags = typeof tags === "string" ? JSON.parse(tags) : tags;
  if (file) blog.thumbnail = getImageUrl(file);

  await blog.save();
  return await Blog.findById(id).populate("blog_category_id");
};

const deleteBlog = async (id) => {
  const blog = await Blog.findById(id);
  if (!blog) throw new CustomError("Blog not found", 404);
  await Blog.findByIdAndDelete(id);
  return true;
};

const getAllBlogs = async (query) => {
  const filter = {};
  if (query.is_active !== undefined) filter.is_active = query.is_active === "true";
  const blogs = await Blog.find(filter).populate("blog_category_id").sort({ createdAt: -1 });
  return blogs;
};

const getBlogById = async (id) => {
  const blog = await Blog.findById(id).populate("blog_category_id");
  if (!blog) throw new CustomError("Blog not found", 404);
  return blog;
};

const getFeaturedBlogs = async () => {
  const blogs = await Blog.find({ is_featured: true, is_active: true })
    .populate("blog_category_id")
    .sort({ createdAt: -1 });
  return blogs;
};

const getBlogsByCategory = async (categoryId, query) => {
  const filter = { blog_category_id: categoryId };
  if (query.is_active !== undefined) filter.is_active = query.is_active === "true";
  const blogs = await Blog.find(filter).populate("blog_category_id").sort({ createdAt: -1 });
  return blogs;
};

const searchBlogs = async (query) => {
  const { q } = query;
  if (!q) throw new CustomError("Search query is required", 400);

  const filter = {
    $or: [
      { title: { $regex: q, $options: "i" } },
      { short_description: { $regex: q, $options: "i" } },
      { tags: { $in: [new RegExp(q, "i")] } },
    ],
    is_active: true,
  };

  const blogs = await Blog.find(filter).populate("blog_category_id").sort({ createdAt: -1 });
  return blogs;
};

const changeBlogStatus = async (id) => {
  const blog = await Blog.findById(id);
  if (!blog) throw new CustomError("Blog not found", 404);
  blog.is_active = !blog.is_active;
  await blog.save();
  return blog;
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
