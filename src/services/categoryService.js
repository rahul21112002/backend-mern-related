import CategoryModel from "../models/categoryModel.js";

export const createCategory = async (data) => {
  return await CategoryModel.create(data);
};

export const getAllCategories = async () => {
  return await CategoryModel.find();
};

export const getCategoryById = async (id) => {
  return await CategoryModel.findById(id);
};

export const updateCategory = async (id, data) => {
  return await CategoryModel.findByIdAndUpdate(id, data, { new: true });
};

export const deleteCategory = async (id) => {
  return await CategoryModel.findByIdAndDelete(id);
};
