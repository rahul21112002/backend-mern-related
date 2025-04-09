import express from "express";
import {
    create, 
    findAll,
    findOne,
    update,
    remove,
} from "../controllers/contact_reportsController.js";
import authMiddleware from "../middleware/auth.js";

const contact_reportsRouter = express.Router();

contact_reportsRouter.post("/create", authMiddleware, create);
contact_reportsRouter.get("/getall", authMiddleware, findAll);
contact_reportsRouter.get("/getbyid/:id", authMiddleware, findOne);
contact_reportsRouter.put("/updatebyid/:id", authMiddleware, update);
contact_reportsRouter.delete("/deletebyid/:id", authMiddleware, remove);

export default contact_reportsRouter;