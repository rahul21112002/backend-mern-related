import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "users_table",
  },
  title: { type: String, required: true, unique: true },
  description: { type: String, required: true },

  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "category_table",
    required: true,
  },
  subcategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "subcategory_table",
    required: true,
  },

  tags: [{ type: String, required: true }],

  location: {
    city: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "city_table",
      required: true,
    },
    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "state_table",
      required: true,
    },
    country: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "country_table",
      required: true,
    },
  },

  media: [{ type: String, required: true }], // array of file URLs

  packageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "package_table",
    required: true,
  },
  packageType: { type: String, required: true }, // "standard", "featured", etc.

  duration: { type: Number, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },

  isPaid: { type: Boolean, required: true },
  amount: { type: Number, required: true },

  views: { type: Number, default: 0, required: true },
  isTrending: { type: Boolean, default: false, required: true },

  featuredAddons: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "addons_table",
      required: true,
    },
  ],

  status: { type: String, required: true },

  createdAt: { type: Date, default: Date.now, required: true },
  updatedAt: { type: Date, default: Date.now, required: true },

  customFields: {
    type: Object,
    default: {},
    required: true,
  },

  // customFields: {
  //   type: Map,
  //   of: mongoose.Schema.Types.Mixed,
  //   default: {},
  //   required: true,
  // },
  
  metadata: {
    title: { type: String, required: false },
    description: { type: String, required: false },
    keywords: [{ type: String, required: false }],
  },
});

const PostModel = mongoose.model("post_table", PostSchema);

export default PostModel;
