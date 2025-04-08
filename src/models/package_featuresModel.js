import mongoose from "mongoose";

const DurationSchema = new mongoose.Schema({
  days: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  }
}, { _id: false });

const Package_featuresSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  attachment: {
    type: String,
    required: false, // set to true if mandatory
  },
  durations: {
    type: [DurationSchema],
    required: true,
  },
  status: { type: String, required: true },
  meta_data: { type: Object, required: false },
}, 

{ timestamps: true }); // automatically manages createdAt and updatedAt



const Package_featuresSchemaModel = mongoose.model("Package_features", Package_featuresSchema);

export default Package_featuresSchemaModel;
