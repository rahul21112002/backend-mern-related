import express from "express";
import {
  createCategoryController,
  getAllCategoriesController,
  getCategoryByIdController,
  updateCategoryController,
  deleteCategoryController,
} from "../controllers/categoryController.js";

const categoryRoutes = express.Router();

categoryRoutes.post("/createcategory", createCategoryController);
categoryRoutes.get("/getcategory", getAllCategoriesController);
categoryRoutes.get("/getcategory/:id", getCategoryByIdController);
categoryRoutes.put("/updatecategory/:id", updateCategoryController);
categoryRoutes.delete("/deletecategory/:id", deleteCategoryController);

export default categoryRoutes;
