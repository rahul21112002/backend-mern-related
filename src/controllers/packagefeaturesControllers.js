import {
  featureCreate,
  getFeatures,
  featureDelete,
  featureUpdate,
} from "../services/packagefeatureServices.js";
import featureModel from "../models/package_featuresModel.js";
import fs from "fs";
import path from "path";
import mongoose from "mongoose";

const createFeature = async (req, res) => {
  try {
    const file = req.file;
    // const { name, durations, status } = req.body;

    // Create DB record
    const result = await featureCreate(req.body);
    console.log("file", file); // Log the result of feature creation
    // If DB record saved successfully, write file and update attachment
    if (result.status === 201 && file) {
      const ext = path.extname(file.originalname);
      const base = path.basename(file.originalname, ext);
      const filename = `${base}-${Date.now()}${ext}`;
      const filePath = path.join("public", "images", filename);

      // Make sure folder exists
      const dirPath = path.dirname(filePath);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }

      // Save file to disk
      fs.writeFileSync(filePath, file.buffer);

      // Update DB with file path
      await featureModel.findByIdAndUpdate(result.result._id, {
        attachment: `/images/${filename}`,
      });

      result.result.attachment = `/images/${filename}`;
    }

    return res.status(result.status).send(result);
  } catch (err) {
    console.error("Error in createFeature:", err);
    return res.status(500).send({
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

const fetchFeatures = async (req, res) => {
  try {
    const { id } = req.params;

    if (id && !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid Feature ID format" });
    }

    const result = await getFeatures(id);

    if (!result) {
      return res
        .status(404)
        .json({ message: id ? "Feature not found" : "No Features found" });
    }

    res.status(200).json({
      message: id
        ? "Feature fetched successfully"
        : "Features fetched successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error fetching Features:", error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const updateFeatures = async (request, response) => {
  try {
    const { id } = request.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return response
        .status(400)
        .json({ message: "Invalid feature ID format" });
    }

    const result = await featureUpdate(id, request.body, request.file);
    return response.status(result.status).json({ message: result.message });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Error updating feature", error: error.message });
  }
};

// const deleteFeatures = async (request, response) => {
//   try {
//     const { id } = request.params;

//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return response.status(400).json({ message: "Invalid feature ID format" });
//     }

//     const result = await featureDelete(id);
//     response.status(200).json(result);
//   } catch (error) {
//     response.status(500).json({
//       message: "Error deleting feature",
//       error: error.message,
//     });
//   }
// };

const deleteFeatures = async (request, response) => {
  try {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return response
        .status(400)
        .json({ message: "Invalid feature ID format" });
    }

    const result = await featureDelete(id);
    return response.status(result.status).json(result);
  } catch (error) {
    response.status(500).json({
      message: "Error deleting feature",
      error: error.message,
    });
  }
};

export { createFeature, fetchFeatures, deleteFeatures, updateFeatures };
