const express = require("express");
const router = express.Router();
const controller = require("../controllers/productType.controller");
const { createProductTypeValidation, updateProductTypeValidation } = require("../validations/productType.validation");
const validate = require("../middlewares/validate");
const { createUpload } = require("../middlewares/upload");

const upload = createUpload("products/types", "type");

router.post("/create", upload.single("image"), createProductTypeValidation, validate, controller.createProductType);
router.put("/update/:id", upload.single("image"), updateProductTypeValidation, validate, controller.updateProductType);
router.delete("/delete/:id", controller.deleteProductType);
router.get("/get-all", controller.getAllProductTypes);
router.get("/get-by-id/:id", controller.getProductTypeById);
router.get("/by-category/:categoryId", controller.getProductTypesByCategory);
router.patch("/change-status/:id", controller.changeProductTypeStatus);

module.exports = router;
