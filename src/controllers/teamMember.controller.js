const teamMemberService = require("../services/teamMember.service");

const createTeamMember = async (req, res, next) => {
  try {
    const member = await teamMemberService.createTeamMember(req.body, req.file);
    return res.status(201).json({
      success: true,
      message: "Team member created successfully",
      data: member,
    });
  } catch (error) {
    next(error);
  }
};

const updateTeamMember = async (req, res, next) => {
  try {
    const member = await teamMemberService.updateTeamMember(req.params.id, req.body, req.file);
    return res.status(200).json({
      success: true,
      message: "Team member updated successfully",
      data: member,
    });
  } catch (error) {
    next(error);
  }
};

const deleteTeamMember = async (req, res, next) => {
  try {
    await teamMemberService.deleteTeamMember(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Team member deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const getAllTeamMembers = async (req, res, next) => {
  try {
    const members = await teamMemberService.getAllTeamMembers(req.query);
    return res.status(200).json({
      success: true,
      message: "Team members fetched successfully",
      data: members,
    });
  } catch (error) {
    next(error);
  }
};

const getTeamMemberById = async (req, res, next) => {
  try {
    const member = await teamMemberService.getTeamMemberById(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Team member fetched successfully",
      data: member,
    });
  } catch (error) {
    next(error);
  }
};

const changeTeamMemberStatus = async (req, res, next) => {
  try {
    const member = await teamMemberService.changeTeamMemberStatus(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Team member status updated successfully",
      data: member,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
  getAllTeamMembers,
  getTeamMemberById,
  changeTeamMemberStatus,
};
