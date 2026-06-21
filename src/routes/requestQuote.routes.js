const express = require("express");
const router = express.Router();
const controller = require("../controllers/requestQuote.controller");
const { createRequestQuoteValidation, changeStatusValidation } = require("../validations/requestQuote.validation");
const validate = require("../middlewares/validate");

router.post("/create", createRequestQuoteValidation, validate, controller.createRequestQuote);
router.put("/update/:id", controller.updateRequestQuote);
router.delete("/delete/:id", controller.deleteRequestQuote);
router.get("/get-all", controller.getAllRequestQuotes);
router.get("/get-by-id/:id", controller.getRequestQuoteById);
router.patch("/change-status/:id", changeStatusValidation, validate, controller.changeRequestQuoteStatus);
router.get("/by-product/:productId", controller.getQuotesByProduct);

module.exports = router;
