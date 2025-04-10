import mongoose from "mongoose";

const DurationSchema = new mongoose.Schema(
  {
    days: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);

const Package_featuresSchema = new mongoose.Schema(
  {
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
    metadata: {
      title: { type: String, required: false },
      description: { type: String, required: false },
      keywords: [{ type: String, required: false }],
    },
  },

  { timestamps: true }
); // automatically manages createdAt and updatedAt

const Package_featuresSchemaModel = mongoose.model(
  "Package_features_table",
  Package_featuresSchema
);

export default Package_featuresSchemaModel;
