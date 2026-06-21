const express = require("express");
const router = express.Router();
const controller = require("../controllers/blogCategory.controller");
const { createBlogCategoryValidation, updateBlogCategoryValidation } = require("../validations/blogCategory.validation");
const validate = require("../middlewares/validate");
const { createUpload } = require("../middlewares/upload");

const upload = createUpload("blog/categories", "blog-category");

router.post("/create", upload.single("image"), createBlogCategoryValidation, validate, controller.createBlogCategory);
router.put("/update/:id", upload.single("image"), updateBlogCategoryValidation, validate, controller.updateBlogCategory);
router.delete("/delete/:id", controller.deleteBlogCategory);
router.get("/get-all", controller.getAllBlogCategories);
router.get("/get-by-id/:id", controller.getBlogCategoryById);
router.patch("/change-status/:id", controller.changeBlogCategoryStatus);

module.exports = router;
