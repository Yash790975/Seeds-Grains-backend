const contactUsService = require("../services/contactUs.service");

const createContact = async (req, res, next) => {
  try {
    const contact = await contactUsService.createContact(req.body);
    return res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

const updateContact = async (req, res, next) => {
  try {
    const contact = await contactUsService.updateContact(req.params.id, req.body);
    return res.status(200).json({
      success: true,
      message: "Contact enquiry updated successfully",
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

const deleteContact = async (req, res, next) => {
  try {
    await contactUsService.deleteContact(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Contact enquiry deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const getAllContacts = async (req, res, next) => {
  try {
    const contacts = await contactUsService.getAllContacts(req.query);
    return res.status(200).json({
      success: true,
      message: "Contact enquiries fetched successfully",
      data: contacts,
    });
  } catch (error) {
    next(error);
  }
};

const getContactById = async (req, res, next) => {
  try {
    const contact = await contactUsService.getContactById(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Contact enquiry fetched successfully",
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

const changeContactStatus = async (req, res, next) => {
  try {
    const contact = await contactUsService.changeContactStatus(req.params.id, req.body.status);
    return res.status(200).json({
      success: true,
      message: "Contact enquiry status updated successfully",
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createContact,
  updateContact,
  deleteContact,
  getAllContacts,
  getContactById,
  changeContactStatus,
};
