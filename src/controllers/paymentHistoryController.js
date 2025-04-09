import {
  createPayment,
  getAllPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
} from "../services/paymentHistoryService.js";

export const create_Payment = async (req, res) => {
  try {
    const payment = await createPayment(req.body);
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAll_Payments = async (req, res) => {
  try {
    const payments = await getAllPayments();
    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const get_Payment_ById = async (req, res) => {
  try {
    const payment = await getPaymentById(req.params.id);
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    res.status(200).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const update_Payment = async (req, res) => {
  try {
    const updated = await updatePayment(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: "Payment not found" });
    res.status(200).json({ message: "Payment updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const delete_Payment = async (req, res) => {
  try {
    const deleted = await deletePayment(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Payment not found" });
    res.status(200).json({ message: "Payment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
