import express from "express";
import {
    postCustomProperties, fetchCustomProperties, deleteCustomProperties, updateCustomProperties
} from "../controllers/customePropertyController.js";
import authMiddleware from "../middleware/auth.js";



const customPropertiesRouter = express.Router();


customPropertiesRouter.post("/createcustomproperty", authMiddleware, postCustomProperties);
customPropertiesRouter.get("/fetchcustomproperty/:id?", authMiddleware, fetchCustomProperties);
customPropertiesRouter.delete("/deletecustomproperty/:id", authMiddleware, deleteCustomProperties);
customPropertiesRouter.put("/updatecustomproperty/:id", authMiddleware, updateCustomProperties);



export default customPropertiesRouter;