import express from "express";
import multer from "multer";
import {
    createFeature,
    fetchFeatures,
    deleteFeatures,
    updateFeatures
} from "../controllers/packagefeaturesControllers.js";
import authMiddleware from "../middleware/auth.js";

const storage = multer.memoryStorage();
const upload = multer({ storage });

const Package_featuresRouter = express.Router();

Package_featuresRouter.post("/createfeature", authMiddleware,upload.single("attachment"), createFeature);
Package_featuresRouter.get("/fetchfeatures/:id?", authMiddleware, fetchFeatures);
Package_featuresRouter.delete("/deletefeature/:id", authMiddleware, deleteFeatures);
Package_featuresRouter.put("/updatefeature/:id", authMiddleware, upload.single("attachment"), updateFeatures);




export default Package_featuresRouter;
