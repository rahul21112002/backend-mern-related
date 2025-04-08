// import mongoose from "mongoose";

// const Schema = mongoose.Schema;

// const PostSchema = new Schema({
//   userId: { type: Schema.Types.ObjectId, ref: "users_table", required: true },

//   title: { type: String, required: true },
//   description: { type: String, required: true },

//   category: { type: Schema.Types.ObjectId, required: true },
//   subcategory: { type: Schema.Types.ObjectId, required: true },

//   tags: [{ type: String }],

//   location: {
//     city: { type: Schema.Types.ObjectId, required: true },
//     state: { type: Schema.Types.ObjectId, required: true },
//   },

//   media: [{ type: String }], // file URLs

//   packageId: { type: Schema.Types.ObjectId },
//   packageType: {
//     type: String,
//     enum: ["standard", "featured", "premium"],
//     default: "standard",
//   },

//   duration: { type: Number },
//   startDate: { type: Date },
//   endDate: { type: Date },

//   isPaid: { type: Boolean, default: false },
//   amount: { type: Number },

//   views: { type: Number, default: 0 },
//   isTrending: { type: Boolean, default: false },

//   featuredAddons: [{ type: Schema.Types.ObjectId }],

//   status: { type: String, required: true },

//   createdAt: { type: Date, default: Date.now },
//   updatedAt: { type: Date, default: Date.now },

//   customFields: {
//     type: Map,
//     of: mongoose.Schema.Types.Mixed,
//     default: {},
//   },
// });

// const PostModel = mongoose.model("post_table", PostSchema);

// export default PostModel;

import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "users_table",
  },
  title: { type: String, required: true },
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
  },

  media: [{ type: String, required: true }], // array of file URLs

  packageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "package_table",
    required: true,
  },
  packageType: { type: String, required: true },  // "standard", "featured", etc.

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
    type: Map,
    of: mongoose.Schema.Types.Mixed,
    default: {},
    required: true,
  },
});

const PostModel = mongoose.model("post_table", PostSchema);

export default PostModel;
