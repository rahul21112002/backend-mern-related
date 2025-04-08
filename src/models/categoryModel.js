import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: { type: String, required: true }
});

const CategoryModel = mongoose.model("category_table", CategorySchema);

export default CategoryModel;
