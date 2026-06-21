const express = require("express");
const router = express.Router();
const controller = require("../controllers/productCategory.controller");
const { createProductCategoryValidation, updateProductCategoryValidation } = require("../validations/productCategory.validation");
const validate = require("../middlewares/validate");
const { createUpload } = require("../middlewares/upload");

const upload = createUpload("products/categories", "category");

router.post("/create", upload.single("image"), createProductCategoryValidation, validate, controller.createProductCategory);
router.put("/update/:id", upload.single("image"), updateProductCategoryValidation, validate, controller.updateProductCategory);
router.delete("/delete/:id", controller.deleteProductCategory);
router.get("/get-all", controller.getAllProductCategories);
router.get("/get-by-id/:id", controller.getProductCategoryById);
router.patch("/change-status/:id", controller.changeProductCategoryStatus);

module.exports = router;
