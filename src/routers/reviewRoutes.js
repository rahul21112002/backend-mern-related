import express from "express";
import {
    postReview, fetchReviews, deleteReview, updateReview
} from "../controllers/reviewController.js";
import authMiddleware from "../middleware/auth.js";



const reviewRouter = express.Router();


reviewRouter.post("/createreview", authMiddleware, postReview);
reviewRouter.get("/fetchreview/:id?", authMiddleware, fetchReviews);
reviewRouter.delete("/deletereview/:id", authMiddleware, deleteReview);
reviewRouter.put("/updatereview/:id", authMiddleware, updateReview);



export default reviewRouter;