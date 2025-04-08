import mongoose from "mongoose";

const UsersSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  userType: { type: String, required: true },
  company: { type: String, required: false },
  status: { type: String, required: true },
  address: { type: String, required: false },
  createdAt: { type: String, required: true },
  updatedAt: { type: String, required: true },
  roles: { type: String, required: true },
  adminID: { type: String, required: false },
  otp: { type: String, required: true },
  permissions: {
    Reports: {
      view: { type: Number, required: false },
      update: { type: Number, required: false },
      delete: { type: Number, required: false },
    },
    Vendor: {
      view: { type: Number, required: false },
      update: { type: Number, required: false },
      delete: { type: Number, required: false },
    },
    metadata: {
      title: { type: String, required: false },
      description: { type: String, required: false },
      keywords: [{ type: String, required: false }],
    },
  },
});

const UsersModel = mongoose.model("users_table", UsersSchema);

export default UsersModel;
