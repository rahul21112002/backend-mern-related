import CategoryModel from "../models/categoryModel.js";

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

export const deleteCategory = async (id) => {
  return await CategoryModel.findByIdAndDelete(id);
};
