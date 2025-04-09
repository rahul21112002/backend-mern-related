import mongoose from "mongoose";

const paymentHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "users_table",
    },
    postId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "post_table",
    },
    packageId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "package_table",
    },
    amount: {
      type: Number,
      required: true,
    },
    transactionId: {
      type: String,
      required: true,
    },
    method: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      required: true,
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
    paymentDate: {
      type: Date,
      default: Date.now,
    },
    startDate: Date,
    endDate: Date,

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

const paymentHistoryModel = mongoose.model(
  "PaymentHistory_table",
  paymentHistorySchema
);
export default paymentHistoryModel;
