import mongoose from "mongoose";

const StateSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    countryId: { type: mongoose.Schema.Types.ObjectId, ref: "country_table" },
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

const stateModel = mongoose.model("state_table", StateSchema);

export default stateModel;
