import mongoose from "mongoose";

const CountrySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    metadata: {
      title: { type: String, required: false },
      description: { type: String, required: false },
      keywords: [{ type: String, required: false }],
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

const countryModel = mongoose.model("country_table", CountrySchema);

export default countryModel;
