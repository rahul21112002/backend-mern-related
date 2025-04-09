// import SubcategoryModel from "../models/subcategoryModel.js";

// // Normalize name: trim, lowercase, remove inner spaces
// const normalizeName = (name) => name.replace(/\s+/g, "").trim().toLowerCase();

// const createSubcategory = async (data) => {
//   // Normalize the name: remove all spaces and lowercase it
//   const normalizedName = normalizeName(data.name);

//   // Check if a subcategory with this normalized name already exists
//   const allSubcategories = await SubcategoryModel.find();

//   const exists = allSubcategories.some(
//     (sub) => normalizeName(sub.name) === normalizedName
//   );

//   if (exists) {
//     throw new Error("Subcategory name must be unique");
//   }

//   // Store only the normalized name in the database
//   data.name = normalizedName;

//   return await SubcategoryModel.create(data);
// };

// const getAllSubcategories = async () => {
//   return await SubcategoryModel.find().populate("categoryId", "name");
// };

// const getSubcategoryById = async (id) => {
//   return await SubcategoryModel.findById(id).populate("categoryId", "name");
// };

// const updateSubcategory = async (id, data) => {
//   const normalizedName = normalizeName(data.name);

//   const allSubcategories = await SubcategoryModel.find({
//     _id: { $ne: id }, // Exclude the current subcategory being updated
//   });

//   const exists = allSubcategories.some(
//     (sub) => normalizeName(sub.name) === normalizedName
//   );

//   if (exists) {
//     throw new Error("Subcategory name must be unique");
//   }

//   data.name = normalizedName;

//   return await SubcategoryModel.findByIdAndUpdate(id, data, { new: true });
// };

// const deleteSubcategory = async (id) => {
//   return await SubcategoryModel.findByIdAndDelete(id);
// };

// export default {
//   createSubcategory,
//   getAllSubcategories,
//   getSubcategoryById,
//   updateSubcategory,
//   deleteSubcategory,
// };

import SubcategoryModel from "../models/subcategoryModel.js";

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

const deleteSubcategory = async (id) => {
  return await SubcategoryModel.findByIdAndDelete(id);
};

export default {
  createSubcategory,
  getAllSubcategories,
  getSubcategoryById,
  updateSubcategory,
  deleteSubcategory,
};
