import express from "express";
import {
    postPackage,
    fetchPackage,
    deletePackage,
    updatePackage
} from "../controllers/packageControllers.js";



const packageRouter = express.Router();

packageRouter.post("/createpackage", postPackage);
packageRouter.get("/fetchpackage/:id?", fetchPackage);
packageRouter.delete("/deletepackage/:id", deletePackage);
packageRouter.put("/updatepackage/:id", updatePackage);

export default packageRouter;