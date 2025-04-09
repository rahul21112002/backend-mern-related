import contact_reportsModel from "../models/contact_reportsModel.js";

export const createContactReport = async (data) => {
  return await contact_reportsModel.create(data);
};

export const getAllContactReports = async () => {
  return await contact_reportsModel.find();
};

export const getContactReportById = async (id) => {
  return await contact_reportsModel.findById(id);
};

export const updateContactReport = async (id, data) => {
  return await contact_reportsModel.findByIdAndUpdate(id, data, { new: true });
};

export const deleteContactReport = async (id) => {
  return await contact_reportsModel.findByIdAndDelete(id);
};