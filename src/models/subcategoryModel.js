import mongoose from "mongoose";

const SubcategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: { type: String, required: true },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "category_table",
    required: true
  }
});

const SubcategoryModel = mongoose.model("subcategory_table", SubcategorySchema);

export default SubcategoryModel;
