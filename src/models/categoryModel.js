import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    status: { type: String, required: true },
    metadata: {
      title: { type: String, required: false },
      description: { type: String, required: false },
      keywords: [{ type: String, required: false }],
    },
  },
  {
    timestamps: true, // automatically adds createdAt and updatedAt
  }
);

const CategoryModel = mongoose.model("category_table", CategorySchema);

export default CategoryModel;
