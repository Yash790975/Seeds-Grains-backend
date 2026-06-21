const express = require("express");
const router = express.Router();
const controller = require("../controllers/product.controller");
const { createProductValidation, updateProductValidation } = require("../validations/product.validation");
const validate = require("../middlewares/validate");
const { createUpload } = require("../middlewares/upload");

const upload = createUpload("products/product", "product");

const productUpload = upload.fields([
  { name: "images", maxCount: 10 },
  { name: "featured_image", maxCount: 1 },
]);

router.post("/create", productUpload, createProductValidation, validate, controller.createProduct);
router.put("/update/:id", productUpload, updateProductValidation, validate, controller.updateProduct);
router.delete("/delete/:id", controller.deleteProduct);
router.get("/get-all", controller.getAllProducts);
router.get("/featured", controller.getFeaturedProducts);
router.get("/get-by-id/:id", controller.getProductById);
router.get("/by-category/:categoryId", controller.getProductsByCategory);
router.get("/by-type/:typeId", controller.getProductsByType);

module.exports = router;
