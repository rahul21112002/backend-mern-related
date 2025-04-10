import SubcategoryService from "../services/subcategoryService.js";

export const createSubcategory = async (req, res) => {
  try {
    const subcategory = await SubcategoryService.createSubcategory(req.body);
    res.status(201).json(subcategory);
  } catch (error) {
    if (error.code === 11000) {
      // Duplicate key error
      return res
        .status(400)
        .json({ message: "Subcategory name must be unique" });
    }
    res.status(500).json({ message: error.message });
  }
};

export const getAllSubcategories = async (req, res) => {
  try {
    const subcategories = await SubcategoryService.getAllSubcategories();
    res.status(200).json(subcategories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSubcategoryById = async (req, res) => {
  try {
    const subcategory = await SubcategoryService.getSubcategoryById(
      req.params.id
    );
    if (!subcategory)
      return res.status(404).json({ message: "Subcategory not found" });
    res.status(200).json(subcategory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSubcategory = async (req, res) => {
  try {
    const updatedSubcategory = await SubcategoryService.updateSubcategory(
      req.params.id,
      req.body
    );
    if (!updatedSubcategory)
      return res.status(404).json({ message: "Subcategory not found" });
    res.status(200).json({ message: "Subcategory updated successfully" });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ message: "Subcategory name must be unique" });
    }
    res.status(500).json({ message: error.message });
  }
};

// export const deleteSubcategory = async (req, res) => {
//   try {
//     const result = await SubcategoryService.deleteSubcategory(req.params.id);
//     if (!result)
//       return res.status(404).json({ message: "Subcategory not found" });
//     res.status(200).json({ message: "Subcategory deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

export const deleteSubcategory = async (req, res) => {
  try {
    const result = await SubcategoryService.deleteSubcategory(req.params.id);

    if (result?.status && result?.message) {
      return res.status(result.status).json({ message: result.message });
    }

    // Fallback if service doesn't return status/message (just in case)
    return res.status(500).json({ message: "Unexpected error occurred" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
