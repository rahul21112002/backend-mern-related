import paymentHistoryModel from '../models/paymentHistoryModel.js';

export const createPayment = async (data) => {
  return await paymentHistoryModel.create(data);
};

export const getAllPayments = async () => {
  return await paymentHistoryModel.find();
};

export const getPaymentById = async (id) => {
  return await paymentHistoryModel.findById(id);
};

export const updatePayment = async (id, data) => {
  return await paymentHistoryModel.findByIdAndUpdate(id, data, { new: true });
};

export const deletePayment = async (id) => {
  return await paymentHistoryModel.findByIdAndDelete(id);
};
