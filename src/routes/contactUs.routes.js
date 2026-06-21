const express = require("express");
const router = express.Router();
const controller = require("../controllers/contactUs.controller");
const { createContactValidation, changeContactStatusValidation } = require("../validations/contactUs.validation");
const validate = require("../middlewares/validate");

router.post("/create", createContactValidation, validate, controller.createContact);
router.put("/update/:id", controller.updateContact);
router.delete("/delete/:id", controller.deleteContact);
router.get("/get-all", controller.getAllContacts);
router.get("/get-by-id/:id", controller.getContactById);
router.patch("/change-status/:id", changeContactStatusValidation, validate, controller.changeContactStatus);

module.exports = router;
