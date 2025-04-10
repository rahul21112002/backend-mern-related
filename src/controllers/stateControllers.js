import {
  createState,
  fetchState,
  stateDelete,
  stateUpdate,
} from "../services/stateServices.js";
import mongoose from "mongoose";

const postState = async (request, response) => {
  try {
    const result = await createState(request.body);
    return response.send(result);
  } catch (err) {
    console.error("Error creating state:", err);
    return {
      message: "Failed to create state",
      status: 500,
      error: err.message,
    };
  }
};

const getState = async (req, res) => {
  try {
    const { id } = req.params;

    if (id && !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid state ID format" });
    }

    const result = await fetchState(id);

    if (!result) {
      return res
        .status(404)
        .json({ message: id ? "state not found" : "No states found" });
    }

    res.status(200).json({
      message: id
        ? "state fetched successfully"
        : "states fetched successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error fetching states:", error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const updateState = async (request, response) => {
  try {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return response.status(400).json({ message: "Invalid state ID format" });
    }
    const result = await stateUpdate(id, request.body);

    return response.status(result.status).json({ message: result.message });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Error updating state", error: error.message });
  }
};

// const deleteState = async (request, response) => {
//     try {
//         const { id } = request.params;

//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return response.status(400).json({ message: "Invalid state ID format" });
//         }

//         const result = await stateDelete(id);
//         response.status(200).json(result);
//     } catch (error) {
//         response.status(500).json({
//             message: "Error deleting state",
//             error: error.message,
//         });
//     }
// };

const deleteState = async (request, response) => {
  try {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return response.status(400).json({ message: "Invalid state ID format" });
    }

    const result = await stateDelete(id);
    return response.status(result.status).json({ message: result.message });
  } catch (error) {
    response.status(500).json({
      message: "Error deleting state",
      error: error.message,
    });
  }
};

export { postState, getState, deleteState, updateState };
