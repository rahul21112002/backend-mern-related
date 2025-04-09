import mongoose from "mongoose";

const subscriberSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  status: {
    type: String,
    default: "1",
  },
  subscribedAt: {
    type: Date,
    default: Date.now,
  },
  metadata: {
    title: { type: String, required: false },
    description: { type: String, required: false },
    keywords: [{ type: String, required: false }],
  },
});

const subscriberModel = mongoose.model("Subscriber_table", subscriberSchema);
export default subscriberModel;
