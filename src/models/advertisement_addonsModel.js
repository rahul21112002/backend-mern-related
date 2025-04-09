import mongoose from "mongoose";

const advertisement_addonsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    page: {
      type: String,
      required: true,
    },
    sizes: {
      width: {
        type: Number,
        required: true,
      },
      height: {
        type: Number,
        required: true,
      },
    },
    prices: [
      {
        duration: Number,
        price: Number,
      },
    ],
    isAdvert: {
      type: Boolean,
      default: false,
    },
    isSelectable: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      default: "1",
    },
    metadata: {
      title: { type: String, required: false },
      description: { type: String, required: false },
      keywords: [{ type: String, required: false }],
    },
  },
  {
    timestamps: true,
  }
);

const advertisement_addons = mongoose.model(
  "advertisement_addons_table",
  advertisement_addonsSchema
);
export default advertisement_addons;
