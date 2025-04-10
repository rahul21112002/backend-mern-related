import {
  createCountry,
  fetchCountry,
  countryDelete,
  countryUpdate,
} from "../services/countryServices.js";
import mongoose from "mongoose";

const postCountry = async (request, response) => {
  try {
    const result = await createCountry(request.body);
    return response.send(result);
  } catch (err) {
    console.error("Error creating country:", err);
    return {
      message: "Failed to create country",
      status: 500,
      error: err.message,
    };
  }
};

const getCountry = async (req, res) => {
  try {
    const { id } = req.params;

    if (id && !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid Country ID format" });
    }

    const result = await fetchCountry(id);

    if (!result) {
      return res
        .status(404)
        .json({ message: id ? "Country not found" : "No Countries found" });
    }

    res.status(200).json({
      message: id
        ? "Country fetched successfully"
        : "Countries fetched successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error fetching Countries:", error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const updateCountry = async (request, response) => {
  try {
    const { id } = request.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return response
        .status(400)
        .json({ message: "Invalid country ID format" });
    }

    const result = await countryUpdate(id, request.body);

    return response.status(result.status).json({ message: result.message });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Error updating country", error: error.message });
  }
};

// const deleteCountry = async (request, response) => {
//     try {
//         const { id } = request.params;

//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return response.status(400).json({ message: "Invalid country ID format" });
//         }

//         const result = await countryDelete(id);
//         response.status(200).json(result);
//     } catch (error) {
//         response.status(500).json({
//             message: "Error deleting country",
//             error: error.message,
//         });
//     }
// };

const deleteCountry = async (request, response) => {
  try {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return response
        .status(400)
        .json({ message: "Invalid country ID format" });
    }

    const result = await countryDelete(id);

    return response
      .status(result.status || 200)
      .json({ message: result.message });
  } catch (error) {
    return response.status(500).json({
      message: "Error deleting country",
      error: error.message,
    });
  }
};

export { postCountry, getCountry, deleteCountry, updateCountry };
