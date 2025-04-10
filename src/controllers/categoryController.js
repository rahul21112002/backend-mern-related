import {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../services/categoryService.js";
import mongoose from "mongoose";

export const createCategoryController = async (req, res) => {
  try {
    const category = await createCategory(req.body);
    res.status(201).json(category);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "Category name must be unique" });
    }
    res.status(500).json({ error: err.message });
  }
};

export const getAllCategoriesController = async (req, res) => {
  try {
    const categories = await getAllCategories();
    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getCategoryByIdController = async (req, res) => {
  try {
    const category = await getCategoryById(req.params.id);
    if (!category)
      return res.status(404).json({ message: "Category not found" });
    res.status(200).json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateCategoryController = async (req, res) => {
  try {
    const updatedCategory = await updateCategory(req.params.id, req.body);
    if (!updatedCategory)
      return res.status(404).json({ message: "Category not found" });
    res.status(200).json({ message: "Category updated successfully" });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "Category name must be unique" });
    }
    res.status(500).json({ error: err.message });
  }
};

// export const deleteCategoryController = async (req, res) => {
//   try {
//     const deleted = await deleteCategory(req.params.id);
//     if (!deleted)
//       return res.status(404).json({ message: "Category not found" });
//     res.status(200).json({ message: "Category deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

export const deleteCategoryController = async (req, res) => {
  try {
    const categories = req.params.id;

    const result = await deleteCategory(categories);

    // If the service returned a custom status, send that
    if (result?.status && result.status !== 200) {
      return res.status(result.status).json({
        success: false,
        message: result.message,
      });
    }

    // Otherwise, Category was deleted successfully
    return res.status(200).json({
      success: true,
      message: result.message || "Category deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
};



// export const deleteCategoryController = async (request, response) => {
//   try {
//       const { id } = request.params;

//       if (!mongoose.Types.ObjectId.isValid(id)) {
//           return response.status(400).json({ message: "Invalid category ID format" });
//       }

//       const result = await deleteCategory(id);
//       return response.status(result.status).json(result);
//   } catch (error) {
//       response.status(500).json({
//           message: "Error deleting category",
//           error: error.message,
//       });
//   }
// };

