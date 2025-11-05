import userModel from "../models/userModel.js";
// import jwt from "jsonwebtoken";
import argon2 from "argon2";

import {
  generateToken,
  sendOTPEmail,
  sendForgotPasswordEmail,
} from "../utils/jwtUtils.js";
import ContactReportModel from "../models/contact_reportsModel.js";
import PaymentHistoryModel from "../models/paymentHistoryModel.js";
import PostModel from "../models/postModel.js";
import ReviewModel from "../models/reviewModel.js";

const generateOTP = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

const createUser = async (userData) => {
  try {
    // Check if email or mobile already exists using one DB query
    const existingUser = await userModel.findOne({
      $or: [{ email: userData.email }, { mobile: userData.mobile }],
    });

    if (existingUser) {
      const emailExists = existingUser.email === userData.email;
      const mobileExists = existingUser.mobile === userData.mobile;

      if (emailExists && mobileExists) {
        return { message: "Email and Mobile already exist", status: 409 };
      } else if (emailExists) {
        return { message: "Email already exists", status: 409 };
      } else if (mobileExists) {
        return { message: "Mobile already exists", status: 409 };
      }
    } else {
      // Hash the password securely
      const hashedPassword = await argon2.hash(userData.password);
      const Newotp = generateOTP();

      // Send OTP to email
      // await sendOTPEmail(userData.email, Newotp);

      // Create and save the new user
      const newUser = new userModel({
        ...userData,
        otp: Newotp,
        password: hashedPassword,
      });

      const result = await newUser.save();
      if (result) {
        // Send OTP to email
        await sendOTPEmail(userData.email, Newotp);
      }

      return {
        message: "Registered Successfully. OTP sent to email.",
        status: 200,
        result,
      };
    }
  } catch (error) {
    console.error("Error creating user:", error);
    return {
      message: "Internal Server Error",
      status: 500,
      error: error.message,
    };
  }
};

const validateUser = async (email, password) => {
  const user = await userModel.findOne({ email });

  if (!user) {
    return { message: "User Not Found", status: 401 };
  }

  // Check if user is inactive
  if (user.status !== "1") {
    return {
      message: "Your account is inactive. Please contact support.",
      status: 403,
    };
  }

  // Check password
  const isPasswordCorrect = await argon2.verify(user.password, password);
  if (!isPasswordCorrect) {
    return { message: "Password Not Match", status: 401 };
  }

  const jwtToken = generateToken(user);
  return { jwtToken, status: 200, message: "Login Successful" };
};

const userlist = async (request) => {
  let query = {};
  if (request?.params?.email) {
    query.email = request.params.email;
  } else if (request?.params?.id) {
    query.id = request.params.id;
  }
  if (request?.query?.createdBy) {
    const createdBy = Array.isArray(request.query.createdBy)
      ? request.query.createdBy
      : [request.query.createdBy];
    query.createdBy = { $in: createdBy };
  }
  let userDetails = await userModel.find(query, {
    permissions: 1,
    username: 1,
    email: 1,
    role: 1,
  });
  return userDetails;
};

const fetchUsers = async (id) => {
  if (id) {
    const user = await userModel.findById(id).select("-password -otp");
    return user || null;
  }

  const users = await userModel.find().select("-password -otp");
  return users.length > 0 ? users : null;
};

const grtProfile = async (data) => {
  let jwtToken;
  if (data !== undefined) {
    jwtToken = data.split(" ")[1];
  }
  const decoded = jwt.verify(jwtToken, "MY_SECRET_TOKEN");
  const username = decoded;
  return username;
};
const userUpdate = async (id, data) => {
  try {
    // 1. Fetch current user
    const existingUser = await userModel.findById(id);
    if (!existingUser) {
      throw new Error("User not found");
    }

    // 2. Check if email is changing and exists in another user
    if (data.email && data.email !== existingUser.email) {
      const emailExists = await userModel.findOne({
        email: data.email,
        _id: { $ne: id },
      });

      if (emailExists) {
        throw new Error("Email already exists");
      }
    }

    // 3. Check if mobile is changing and exists in another user
    if (data.mobile && data.mobile !== existingUser.mobile) {
      const mobileExists = await userModel.findOne({
        mobile: data.mobile,
        _id: { $ne: id },
      });

      if (mobileExists) {
        throw new Error("Mobile number already exists");
      }
    }

    // 4. Handle password logic
    if (data.password) {
      const isPasswordDifferent = !(await argon2
        .verify(existingUser.password, data.password)
        .catch(() => true));

      if (isPasswordDifferent) {
        data.password = await argon2.hash(data.password);
      } else {
        data.password = existingUser.password;
      }
    } else {
      data.password = existingUser.password;
    }

    // 5. Update the user
    const result = await userModel.updateOne(
      { _id: id },
      {
        $set: {
          ...data,
          updatedAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      throw new Error("User not found");
    }

    return { message: "User updated successfully", status: 200 };
  } catch (error) {
    throw new Error(error.message || "Failed to update user");
  }
};
const userDelete = async (id) => {
  try {
    const dependencies = [];

    const contactExists = await ContactReportModel.findOne({ userId: id });
    if (contactExists) dependencies.push("ContactReport");

    const paymentExists = await PaymentHistoryModel.findOne({ userId: id });
    if (paymentExists) dependencies.push("PaymentHistory");

    const postExists = await PostModel.findOne({ userId: id });
    if (postExists) dependencies.push("Post");

    const reviewExists = await ReviewModel.findOne({ userId: id });
    if (reviewExists) dependencies.push("Review");

    if (dependencies.length > 0) {
      return {
        success: false,
        message: `User cannot be deleted. It is referenced in: ${dependencies.join(
          ", "
        )}.`,
        status: 400,
      };
    }

    const result = await userModel.deleteOne({ _id: id });

    if (result.deletedCount === 0) {
      return { success: false, message: "User not found", status: 404 };
    }

    return { success: true, message: "User deleted successfully", status: 200 };
  } catch (error) {
    throw new Error("Failed to delete user: " + error.message);
  }
};

const optvalidation = async (email, otp) => {
  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      return { message: "User not found", status: 404 };
    }
    if (user.otp !== otp) {
      return { message: "Invalid OTP", status: 401 };
    } else {
      // Update the user's status to "active" or whatever is appropriate
      await userModel.updateOne({ email }, { $set: { status: "1" } });
    }
    return { message: "OTP verified", status: 200 };
  } catch (error) {
    console.error("Error validating OTP:", error);
    return {
      message: "Internal Server Error",
      status: 500,
      error: error.message,
    };
  }
};

const forgotPassword = async (email) => {
  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return { status: 404, message: "User is not registered with this email" };
    }

    // Generate new OTP
    const otp = generateOTP();

    // Replace old registration OTP with this new one
    user.otp = otp;

    // Set expiry to 1 minute for testing
    user.otpExpiresIn = Date.now() + 1 * 60 * 1000;

    await user.save();

    // Send OTP using a separate email template
    await sendForgotPasswordEmail(email, otp);

    return { status: 200, message: "OTP sent to your email" };
  } catch (error) {
    console.error("Error in forgotPassword service:", error);
    throw new Error("Error in forgotPassword service");
  }
};

const updatePassword = async (email, newPassword) => {
  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return {
        status: 404,
        message: "No registered user found for this email",
      };
    }

    // Hash the new password using argon2
    const hashedPassword = await argon2.hash(newPassword);

    // Update the password in the user document
    user.password = hashedPassword;
    await user.save();

    return { status: 200, message: "Password updated successfully" };
  } catch (error) {
    console.error("Error in updatePassword service:", error);
    throw new Error("Error in updatePassword service");
  }
};

export {
  createUser,
  validateUser,
  userlist,
  grtProfile,
  userUpdate,
  userDelete,
  fetchUsers,
  optvalidation,
  forgotPassword,
  updatePassword,
};
