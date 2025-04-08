import SubcategoryModel from "../models/subcategoryModel.js";

const createSubcategory = async (data) => {
  const newSubcategory = new SubcategoryModel(data);
  return await newSubcategory.save();
};

const getAllSubcategories = async () => {
  return await SubcategoryModel.find().populate("categoryId", "name");
};

const getSubcategoryById = async (id) => {
  return await SubcategoryModel.findById(id).populate("categoryId", "name");
};

const updateSubcategory = async (id, data) => {
  return await SubcategoryModel.findByIdAndUpdate(id, { ...data, updatedAt: Date.now() }, { new: true });
};

const deleteSubcategory = async (id) => {
  return await SubcategoryModel.findByIdAndDelete(id);
};

export default {
  createSubcategory,
  getAllSubcategories,
  getSubcategoryById,
  updateSubcategory,
  deleteSubcategory
};
