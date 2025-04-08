import express from "express";
import {
  createSubcategory,
  getAllSubcategories,
  getSubcategoryById,
  updateSubcategory,
  deleteSubcategory
} from "../controllers/subcategoryController.js";

const subcategoryRouter = express.Router();

subcategoryRouter.post("/createsubcategory", createSubcategory);
subcategoryRouter.get("/getsubcategory", getAllSubcategories);
subcategoryRouter.get("/getsubcategory/:id", getSubcategoryById);
subcategoryRouter.put("/updatesubcategory/:id", updateSubcategory);
subcategoryRouter.delete("/deletesubcategory/:id", deleteSubcategory);

export default subcategoryRouter;
