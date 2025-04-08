import { createDistrict, fetchDistrict, districtDelete, districtUpdate } from "../services/districtServices.js";
import mongoose from "mongoose";



const postDistrict = async (request, response) => {
    try {
        const result = await createDistrict(request.body);
        return response.send(result);
    } catch (err) {
        console.error("Error creating district:", err);
        return {
            message: "Failed to create district",
            status: 500,
            error: err.message,
        };
    }
};

const getDistrict = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await fetchDistrict(id);

        if (!result) {
            return res
                .status(404)
                .json({ message: id ? "district not found" : "No districts found" });
        }

        res.status(200).json({
            message: id ? "district fetched successfully" : "districts fetched successfully",
            data: result,
        });
    } catch (error) {
        console.error("Error fetching districts:", error);
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

const updateDistrict = async (request, response) => {
    try {
        const { id } = request.params;
        const result = await districtUpdate(id, request.body);

        return response.status(result.status).json({ message: result.message });
    } catch (error) {
        return response
            .status(500)
            .json({ message: "Error updating district", error: error.message });
    }
};


const deleteDistrict = async (request, response) => {
    try {
        const { id } = request.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response.status(400).json({ message: "Invalid district ID format" });
        }

        const result = await districtDelete(id);
        response.status(200).json(result);
    } catch (error) {
        response.status(500).json({
            message: "Error deleting district",
            error: error.message,
        });
    }
};

export { postDistrict, getDistrict, deleteDistrict, updateDistrict };