import express from "express";
import {
  createSubcategory,
  getAllSubcategories,
  getSubcategoryById,
  updateSubcategory,
  deleteSubcategory
} from "../controllers/subcategoryController.js";
import authMiddleware from "../middleware/auth.js";

const subcategoryRouter = express.Router();

subcategoryRouter.post("/createsubcategory", authMiddleware, createSubcategory);
subcategoryRouter.get("/getsubcategory", authMiddleware, getAllSubcategories);
subcategoryRouter.get("/getsubcategory/:id", authMiddleware, getSubcategoryById);
subcategoryRouter.put("/updatesubcategory/:id", authMiddleware, updateSubcategory);
subcategoryRouter.delete("/deletesubcategory/:id", authMiddleware,deleteSubcategory);

export default subcategoryRouter;
