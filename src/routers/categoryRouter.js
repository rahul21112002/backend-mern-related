import express from "express";
import {
  createCategoryController,
  getAllCategoriesController,
  getCategoryByIdController,
  updateCategoryController,
  deleteCategoryController,
} from "../controllers/categoryController.js";
import authMiddleware from "../middleware/auth.js";


const categoryRoutes = express.Router();

categoryRoutes.post("/createcategory", authMiddleware, createCategoryController);
categoryRoutes.get("/getcategory", authMiddleware, getAllCategoriesController);
categoryRoutes.get("/getcategory/:id", authMiddleware, getCategoryByIdController);
categoryRoutes.put("/updatecategory/:id", authMiddleware, updateCategoryController);
categoryRoutes.delete("/deletecategory/:id", authMiddleware, deleteCategoryController);

export default categoryRoutes;
