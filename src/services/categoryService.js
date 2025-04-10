import CategoryModel from "../models/categoryModel.js";
import SubcategoryModel from "../models/subcategoryModel.js";
import CustomePropertyModel from "../models/customePropertiesModel.js";
import PostModel from "../models/postModel.js";

// Normalize name for comparison
const normalizeName = (name) => name.replace(/\s+/g, "").trim().toLowerCase();

export const createCategory = async (data) => {
  const normalizedName = normalizeName(data.name);

  // Check for duplicate (normalized)
  const allCategories = await CategoryModel.find();
  const exists = allCategories.some(
    (cat) => normalizeName(cat.name) === normalizedName
  );

  if (exists) {
    throw new Error("Category name must be unique");
  }

  // Store the name as user typed it
  return await CategoryModel.create(data);
};

export const getAllCategories = async () => {
  return await CategoryModel.find();
};

export const getCategoryById = async (id) => {
  return await CategoryModel.findById(id);
};

export const updateCategory = async (id, data) => {
  const normalizedName = normalizeName(data.name);

  const allCategories = await CategoryModel.find({ _id: { $ne: id } });
  const exists = allCategories.some(
    (cat) => normalizeName(cat.name) === normalizedName
  );

  if (exists) {
    throw new Error("Category name must be unique");
  }

  // Update while keeping original format
  return await CategoryModel.findByIdAndUpdate(id, data, { new: true });
};

// export const deleteCategory = async (id) => {
//   return await CategoryModel.findByIdAndDelete(id);
// };




// export const deleteCategory = async (id) => {
//   try {
//     // Check if the Category is referenced in other collections
//     const customeExists = await CustomePropertyModel.findOne({ category: id });
//     const postExists = await PostModel.findOne({ category: id });
//     const subcategoryExists = await SubcategoryModel.findOne({ categoryId: id });

//     if (customeExists || postExists || subcategoryExists) {
//       return {
//         message:
//           "Category cannot be deleted. Custome properties or posts or subcategories may exist in other collections.",
//         status: 400,
//       };
//     }

//     // Proceed to delete if no references found
//     const result = await CategoryModel.deleteOne({ _id: id });

//     if (result.deletedCount === 0) {
//       return { message: "Category not found", status: 404 };
//     }

//     return { message: "Category deleted successfully", status: 200 };
//   } catch (error) {
//     throw new Error("Failed to delete Category");
//   }
// };







export const deleteCategory = async (id) => {
  try {
    const dependencies = [];

    const customeExists = await CustomePropertyModel.findOne({ category: id });
    if (customeExists) dependencies.push("CustomeProperty");

    const postExists = await PostModel.findOne({ category: id });
    if (postExists) dependencies.push("Post");

    const subcategoryExists = await SubcategoryModel.findOne({ categoryId: id });
    if (subcategoryExists) dependencies.push("Subcategory");

    if (dependencies.length > 0) {
      return {
        success: false,
        message: `Category cannot be deleted. It is referenced in: ${dependencies.join(", ")}.`,
        status: 400,
      };
    }

    const result = await CategoryModel.deleteOne({ _id: id });

    if (result.deletedCount === 0) {
      return { success: false, message: "Category not found", status: 404 };
    }

    return { success: true, message: "Category deleted successfully", status: 200 };
  } catch (error) {
    throw new Error("Failed to delete Category: " + error.message);
  }
};
