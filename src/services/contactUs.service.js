const { getImageUrl } = require("../middlewares/upload");
const ContactUs = require("../models/contactUs.model");
const CustomError = require("../exceptions/CustomError");
const { ContactStatus } = require("../enums/status.enum");
const { sendMail } = require("../config/mailer");
const { contactUsAdminTemplate, contactUsCustomerTemplate } = require("../config/mailTemplates/contactUs.template");

const createContact = async (data) => {
  const { name, email, mobile, company_name, country, subject, message } = data;

  const contact = await ContactUs.create({
    name, email, mobile, company_name, country, subject, message,
  });

  // 1. Notify the company
  await sendMail({
    to: process.env.COMPANY_MAIL,
    subject: `New Contact Enquiry${subject ? ` — ${subject}` : ""} from ${name}`,
    html: contactUsAdminTemplate({ name, email, mobile, company_name, country, subject, message }),
  });

  // 2. Acknowledge the customer
  await sendMail({
    to: email,
    subject: `We've received your enquiry — ${process.env.COMPANY_NAME}`,
    html: contactUsCustomerTemplate({ name, subject }),
  });

  return contact;
};

const updateContact = async (id, data) => {
  const contact = await ContactUs.findById(id);
  if (!contact) throw new CustomError("Contact enquiry not found", 404);

  const { name, email, mobile, company_name, country, subject, message, status } = data;

  if (name !== undefined) contact.name = name;
  if (email !== undefined) contact.email = email;
  if (mobile !== undefined) contact.mobile = mobile;
  if (company_name !== undefined) contact.company_name = company_name;
  if (country !== undefined) contact.country = country;
  if (subject !== undefined) contact.subject = subject;
  if (message !== undefined) contact.message = message;
  if (status !== undefined) {
    if (!Object.values(ContactStatus).includes(status)) {
      throw new CustomError("Invalid status value", 400);
    }
    contact.status = status;
  }

  await contact.save();
  return contact;
};

const deleteContact = async (id) => {
  const contact = await ContactUs.findById(id);
  if (!contact) throw new CustomError("Contact enquiry not found", 404);
  await ContactUs.findByIdAndDelete(id);
  return true;
};

const getAllContacts = async (query) => {
  const filter = {};
  if (query.status) filter.status = query.status;
  const contacts = await ContactUs.find(filter).sort({ createdAt: -1 });
  return contacts;
};

const getContactById = async (id) => {
  const contact = await ContactUs.findById(id);
  if (!contact) throw new CustomError("Contact enquiry not found", 404);
  return contact;
};

const changeContactStatus = async (id, status) => {
  const contact = await ContactUs.findById(id);
  if (!contact) throw new CustomError("Contact enquiry not found", 404);

  if (!Object.values(ContactStatus).includes(status)) {
    throw new CustomError("Invalid status value", 400);
  }
  contact.status = status;
  await contact.save();
  return contact;
};

module.exports = {
  createContact,
  updateContact,
  deleteContact,
  getAllContacts,
  getContactById,
  changeContactStatus,
};
