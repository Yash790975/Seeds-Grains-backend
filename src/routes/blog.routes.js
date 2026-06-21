const express = require("express");
const router = express.Router();
const controller = require("../controllers/blog.controller");
const { createBlogValidation, updateBlogValidation } = require("../validations/blog.validation");
const validate = require("../middlewares/validate");
const { createUpload } = require("../middlewares/upload");

const upload = createUpload("blog/blogs", "blog");

router.post("/create", upload.single("thumbnail"), createBlogValidation, validate, controller.createBlog);
router.put("/update/:id", upload.single("thumbnail"), updateBlogValidation, validate, controller.updateBlog);
router.delete("/delete/:id", controller.deleteBlog);
router.get("/get-all", controller.getAllBlogs);
router.get("/featured", controller.getFeaturedBlogs);
router.get("/search", controller.searchBlogs);
router.get("/get-by-id/:id", controller.getBlogById);
router.get("/by-category/:categoryId", controller.getBlogsByCategory);
router.patch("/change-status/:id", controller.changeBlogStatus);

module.exports = router;
