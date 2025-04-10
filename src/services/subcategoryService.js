import SubcategoryModel from "../models/subcategoryModel.js";
import PostModel from "../models/postModel.js";

// Normalize name for comparison only
const normalizeName = (name) => name.replace(/\s+/g, "").trim().toLowerCase();

const createSubcategory = async (data) => {
  const normalizedName = normalizeName(data.name);

  // Check for duplicate using normalized comparison
  const allSubcategories = await SubcategoryModel.find();

  const exists = allSubcategories.some(
    (sub) => normalizeName(sub.name) === normalizedName
  );

  if (exists) {
    throw new Error("Subcategory name must be unique");
  }

  // Save original input name (not normalized)
  return await SubcategoryModel.create(data);
};

const getAllSubcategories = async () => {
  return await SubcategoryModel.find().populate("categoryId", "name");
};

const getSubcategoryById = async (id) => {
  return await SubcategoryModel.findById(id).populate("categoryId", "name");
};

const updateSubcategory = async (id, data) => {
  const normalizedName = normalizeName(data.name);

  const allSubcategories = await SubcategoryModel.find({
    _id: { $ne: id }, // Exclude the current subcategory being updated
  });

  const exists = allSubcategories.some(
    (sub) => normalizeName(sub.name) === normalizedName
  );

  if (exists) {
    throw new Error("Subcategory name must be unique");
  }

  // Save the original (typed) name
  return await SubcategoryModel.findByIdAndUpdate(id, data, { new: true });
};

// const deleteSubcategory = async (id) => {
//   return await SubcategoryModel.findByIdAndDelete(id);
// };

const deleteSubcategory = async (id) => {
  try {
    // Check if the subcategory is referenced in posts
    const postExists = await PostModel.findOne({ subcategory: id });

    if (postExists) {
      return {
        message: "Subcategory cannot be deleted. It is referenced in: Post",
        status: 400,
      };
    }

    // Proceed to delete if no references found
    const result = await SubcategoryModel.deleteOne({ _id: id });

    if (result.deletedCount === 0) {
      return { message: "Subcategory not found", status: 404 };
    }

    return { message: "Subcategory deleted successfully", status: 200 };
  } catch (error) {
    throw new Error("Failed to delete Subcategory");
  }
};

export default {
  createSubcategory,
  getAllSubcategories,
  getSubcategoryById,
  updateSubcategory,
  deleteSubcategory,
};
