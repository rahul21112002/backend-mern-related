import {
    createContactReport,
    getAllContactReports,
    getContactReportById,
    updateContactReport,
    deleteContactReport
} from "../services/contact_reportsService.js";

export const create = async (req, res) => {
  try {
    const report = await createContactReport(req.body);
    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const findAll = async (req, res) => {
  try {
    const reports = await getAllContactReports();
    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const findOne = async (req, res) => {
  try {
    const report = await getContactReportById(req.params.id);
    if (!report) return res.status(404).json({ message: "Report not found" });
    res.status(200).json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const report = await updateContactReport(req.params.id, req.body);
    if (!report) return res.status(404).json({ message: "Report not found" });
    res.status(200).json({ message: "Report updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const report = await deleteContactReport(req.params.id);
    if (!report) return res.status(404).json({ message: "Report not found" });
    res.status(200).json({ message: "Report Deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};