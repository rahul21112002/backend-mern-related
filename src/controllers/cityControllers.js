import {
  createCity,
  fetchCity,
  cityDelete,
  cityUpdate,
} from "../services/cityServices.js";
import mongoose from "mongoose";

const postCity = async (request, response) => {
  try {
    const result = await createCity(request.body);
    return response.send(result);
  } catch (err) {
    console.error("Error creating city:", err);
    return {
      message: "Failed to create city",
      status: 500,
      error: err.message,
    };
  }
};

const getCity = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await fetchCity(id);
    if (id && !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid city ID format" });
    }

    if (!result) {
      return res
        .status(404)
        .json({ message: id ? "city not found" : "No cities found" });
    }

    res.status(200).json({
      message: id ? "city fetched successfully" : "cities fetched successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error fetching cities:", error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const updateCity = async (request, response) => {
  try {
    const { id } = request.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return response.status(400).json({ message: "Invalid city ID format" });
    }
    const result = await cityUpdate(id, request.body);

    return response.status(result.status).json({ message: result.message });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Error updating city", error: error.message });
  }
};

// const deleteCity = async (request, response) => {
//     try {
//         const { id } = request.params;

//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return response.status(400).json({ message: "Invalid city ID format" });
//         }

//         const result = await cityDelete(id);
//         response.status(200).json(result);
//     } catch (error) {
//         response.status(500).json({
//             message: "Error deleting city",
//             error: error.message,
//         });
//     }
// };

const deleteCity = async (request, response) => {
  try {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return response.status(400).json({ message: "Invalid city ID format" });
    }

    const result = await cityDelete(id);
    const statusCode = result.status || 200; // fallback if status is missing

    return response.status(statusCode).json(result);
  } catch (error) {
    return response.status(500).json({
      message: "Error deleting city",
      error: error.message,
    });
  }
};

export { postCity, getCity, deleteCity, updateCity };
