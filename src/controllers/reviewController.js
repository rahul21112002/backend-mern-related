import { createReview, fetchReview, reviewDelete, reviewUpdate } from "../services/reviewServices.js";
import mongoose from "mongoose";


const postReview = async (request, response) => {
    try {
        const result = await createReview(request.body);
        return response.send(result);
    } catch (err) {
        response.send(err);
    }
};

const fetchReviews = async (req, res) => {
    try {
        const { id } = req.params;

        if (id && !mongoose.Types.ObjectId.isValid(id)) {
            return res
                .status(400)
                .json({ message: "Invalid review ID format" });
        }

        const result = await fetchReview(id);

        if (!result) {
            return res
                .status(404)
                .json({ message: id ? "review not found" : "No reviews found" });
        }

        res.status(200).json({
            message: id ? "review fetched successfully" : "reviews fetched successfully",
            data: result,
        });
    } catch (error) {
        console.error("Error fetching review:", error);
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
        });
    }
};


const updateReview = async (request, response) => {
    try {
        const { id } = request.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response
                .status(400)
                .json({ message: "Invalid review ID format" });
        }
        const result = await reviewUpdate(id, request.body);

        return response.status(result.status).json({ message: result.message });
    } catch (error) {
        return response
            .status(500)
            .json({ message: "Error updating review", error: error.message });
    }
};

const deleteReview = async (request, response) => {
    try {
        const { id } = request.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response.status(400).json({ message: "Invalid review ID format" });
        }

        const result = await reviewDelete(id);
        response.status(200).json(result);
    } catch (error) {
        response.status(500).json({
            message: "Error deleting review",
            error: error.message,
        });
    }
};

export { postReview, fetchReviews, deleteReview, updateReview };