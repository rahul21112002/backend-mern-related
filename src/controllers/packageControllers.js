import { createPackage, getPackage, packageDelete, packageUpdate } from "../services/packageServices.js";
import mongoose from "mongoose";


const postPackage = async (request, response) => {
    try {
        const result = await createPackage(request.body);
        return response.send(result);
    } catch (err) {
        response.send(err);
    }
};

const fetchPackage = async (req, res) => {
    try {
        const { id } = req.params;
        if (id && !mongoose.Types.ObjectId.isValid(id)) {
            return res
                .status(400)
                .json({ message: "Invalid package ID format" });
        }


        const result = await getPackage(id);

        if (!result) {
            return res
                .status(404)
                .json({ message: id ? "package not found" : "No packages found" });
        }

        res.status(200).json({
            message: id ? "package fetched successfully" : "packages fetched successfully",
            data: result,
        });
    } catch (error) {
        console.error("Error fetching package:", error);
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
        });
    }
};


const updatePackage = async (request, response) => {
    try {
        const { id } = request.params;
        if (id && !mongoose.Types.ObjectId.isValid(id)) {
            return response
                .status(400)
                .json({ message: "Invalid package ID format" });
        }

        const result = await packageUpdate(id, request.body);

        return response.status(result.status).json({ message: result.message });
    } catch (error) {
        return response
            .status(500)
            .json({ message: "Error updating package", error: error.message });
    }
};

const deletePackage = async (request, response) => {
    try {
        const { id } = request.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response.status(400).json({ message: "Invalid package ID format" });
        }

        const result = await packageDelete(id);
        response.status(200).json(result);
    } catch (error) {
        response.status(500).json({
            message: "Error deleting package",
            error: error.message,
        });
    }
};

export { postPackage, fetchPackage, deletePackage, updatePackage };