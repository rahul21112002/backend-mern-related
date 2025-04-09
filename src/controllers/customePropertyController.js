import { createCustomeProperties, getCustomeProperties, customePropertiesDelete, customePropertiesUpdate } from "../services/customePropertiesServices.js";
import mongoose from "mongoose";


const postCustomProperties = async (request, response) => {
    try {
        const result = await createCustomeProperties(request.body);
        return response.send(result);
    } catch (err) {
        response.send(err);
    }
};

const fetchCustomProperties = async (req, res) => {
    try {
        const { id } = req.params;

        if (id && !mongoose.Types.ObjectId.isValid(id)) {
            return res
                .status(400)
                .json({ message: "Invalid customeProperty ID format" });
        }

        const result = await getCustomeProperties(id);

        if (!result) {
            return res
                .status(404)
                .json({ message: id ? "customeProperty not found" : "No customeProperties found" });
        }

        res.status(200).json({
            message: id ? "customeProperty fetched successfully" : "customeProperties fetched successfully",
            data: result,
        });
    } catch (error) {
        console.error("Error fetching customeProperties:", error);
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
        });
    }
};


const updateCustomProperties = async (request, response) => {
    try {
        const { id } = request.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response
                .status(400)
                .json({ message: "Invalid customeProperty ID format" });
        }
        const result = await customePropertiesUpdate(id, request.body);

        return response.status(result.status).json({ message: result.message });
    } catch (error) {
        return response
            .status(500)
            .json({ message: "Error updating customeProperties", error: error.message });
    }
};

const deleteCustomProperties = async (request, response) => {
    try {
        const { id } = request.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response.status(400).json({ message: "Invalid customeProperty ID format" });
        }

        const result = await customePropertiesDelete(id);
        response.status(200).json(result);
    } catch (error) {
        response.status(500).json({
            message: "Error deleting customeProperty",
            error: error.message,
        });
    }
};

export { postCustomProperties, fetchCustomProperties, deleteCustomProperties, updateCustomProperties };