import mongoose from "mongoose";

const SubcategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    status: { type: String, required: true },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "category_table",
      required: true,
    },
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

const SubcategoryModel = mongoose.model("subcategory_table", SubcategorySchema);

export default SubcategoryModel;
