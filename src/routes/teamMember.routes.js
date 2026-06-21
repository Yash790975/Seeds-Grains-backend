const express = require("express");
const router = express.Router();
const controller = require("../controllers/teamMember.controller");
const { createTeamMemberValidation, updateTeamMemberValidation } = require("../validations/teamMember.validation");
const validate = require("../middlewares/validate");
const { createUpload } = require("../middlewares/upload");

const upload = createUpload("team-members", "team-member");

router.post("/create", upload.single("image"), createTeamMemberValidation, validate, controller.createTeamMember);
router.put("/update/:id", upload.single("image"), updateTeamMemberValidation, validate, controller.updateTeamMember);
router.delete("/delete/:id", controller.deleteTeamMember);
router.get("/get-all", controller.getAllTeamMembers);
router.get("/get-by-id/:id", controller.getTeamMemberById);
router.patch("/change-status/:id", controller.changeTeamMemberStatus);

module.exports = router;
