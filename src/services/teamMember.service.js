const { getImageUrl } = require("../middlewares/upload");
const TeamMember = require("../models/teamMember.model");
const CustomError = require("../exceptions/CustomError");

const createTeamMember = async (data, file) => {
  const {
    name, designation, experience, description,
    linkedin, facebook, instagram, twitter,
    email, mobile, display_order, is_active,
  } = data;

  const image = file ? getImageUrl(file) : null;

  const member = await TeamMember.create({
    name, designation, experience, description, image,
    linkedin, facebook, instagram, twitter,
    email, mobile,
    display_order: display_order || 0,
    is_active: is_active !== undefined ? is_active : true,
  });

  return member;
};

const updateTeamMember = async (id, data, file) => {
  const member = await TeamMember.findById(id);
  if (!member) throw new CustomError("Team member not found", 404);

  const {
    name, designation, experience, description,
    linkedin, facebook, instagram, twitter,
    email, mobile, display_order, is_active,
  } = data;

  if (name !== undefined) member.name = name;
  if (designation !== undefined) member.designation = designation;
  if (experience !== undefined) member.experience = experience;
  if (description !== undefined) member.description = description;
  if (linkedin !== undefined) member.linkedin = linkedin;
  if (facebook !== undefined) member.facebook = facebook;
  if (instagram !== undefined) member.instagram = instagram;
  if (twitter !== undefined) member.twitter = twitter;
  if (email !== undefined) member.email = email;
  if (mobile !== undefined) member.mobile = mobile;
  if (display_order !== undefined) member.display_order = display_order;
  if (is_active !== undefined) member.is_active = is_active;
  if (file) member.image = getImageUrl(file);

  await member.save();
  return member;
};

const deleteTeamMember = async (id) => {
  const member = await TeamMember.findById(id);
  if (!member) throw new CustomError("Team member not found", 404);
  await TeamMember.findByIdAndDelete(id);
  return true;
};

const getAllTeamMembers = async (query) => {
  const filter = {};
  if (query.is_active !== undefined) filter.is_active = query.is_active === "true";
  const members = await TeamMember.find(filter).sort({ display_order: 1, createdAt: -1 });
  return members;
};

const getTeamMemberById = async (id) => {
  const member = await TeamMember.findById(id);
  if (!member) throw new CustomError("Team member not found", 404);
  return member;
};

const changeTeamMemberStatus = async (id) => {
  const member = await TeamMember.findById(id);
  if (!member) throw new CustomError("Team member not found", 404);
  member.is_active = !member.is_active;
  await member.save();
  return member;
};

module.exports = {
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
  getAllTeamMembers,
  getTeamMemberById,
  changeTeamMemberStatus,
};
