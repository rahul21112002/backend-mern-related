import express from "express";
import multer from "multer";
import {
    createFeature,
    fetchFeatures,
    deleteFeatures,
    updateFeatures
} from "../controllers/packagefeaturesControllers.js";
// import path from "path";
// import { fileURLToPath } from "url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, path.join(__dirname, "../public/images"));
//     },
//     filename: function (req, file, cb) {
//         const ext = path.extname(file.originalname);
//         const base = path.basename(file.originalname, ext);
//         cb(null, `${base}-${Date.now()}${ext}`);
//     },
// });
const storage = multer.memoryStorage();
const upload = multer({ storage });

const Package_featuresRouter = express.Router();

Package_featuresRouter.post("/createfeature", upload.single("attachment"), createFeature);
Package_featuresRouter.get("/fetchfeatures/:id?", fetchFeatures);
Package_featuresRouter.delete("/deletefeature/:id", deleteFeatures);
Package_featuresRouter.put("/updatefeature/:id", upload.single("attachment"), updateFeatures);




export default Package_featuresRouter;
