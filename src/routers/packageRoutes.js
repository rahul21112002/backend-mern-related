import express from "express";
import {
    postPackage,
    fetchPackage,
    deletePackage,
    updatePackage
} from "../controllers/packageControllers.js";
import authMiddleware from "../middleware/auth.js";



const packageRouter = express.Router();

packageRouter.post("/createpackage", authMiddleware, postPackage);
packageRouter.get("/fetchpackage/:id?", authMiddleware, fetchPackage);
packageRouter.delete("/deletepackage/:id", authMiddleware, deletePackage);
packageRouter.put("/updatepackage/:id", authMiddleware, updatePackage);

export default packageRouter;