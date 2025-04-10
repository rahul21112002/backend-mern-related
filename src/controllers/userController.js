
import {
  createUser,
  validateUser,
  userUpdate,
  userDelete,
  fetchUsers,
  optvalidation,
} from "../services/userServices.js";
import mongoose from "mongoose";
import authMiddleware from "../middleware/auth.js";


  const registerUser = async (request, response) => {
    try {
      const result = await createUser(request.body);
      return response.send(result);
    } catch (err) {
      response.send(err);
    }
  };

  const loginUser = async (request, response) => {
    try {
      const { email, password } = request.body;



const registerUser = async (request, response) => {
  try {
    // console.log("hiii", request.body);
    const result = await createUser(request.body);

    return response.status(result.status).json({
      message: result.message,
      result: result.result, // this will be `undefined` if user already exists, which is okay
    });
  } catch (err) {
    response.send(err);
  }
};

// middleware/staffMiddleware.js
const staffMiddleware = (req, res, next) => {
  if (req.body.roles === 'staff') {
    console.log('Staff middleware executed');
    return authMiddleware(req, res, next);
  }
  next();
};



const loginUser = async (request, response) => {
  try {
    const { email, password } = request.body;

      const result = await validateUser(email, password);

      if (result.status !== 200) {
        return response.status(result.status).json({ message: result.message });
      }

      return response.status(200).json({
        message: "Login successful",
        token: result.jwtToken,
      });
    } catch (error) {
      return response.status(500).json({
        message: "Login failed",
        error: error.message || error,
      });
    }
  };

  const getAllUsers = async (req, res) => {
    try {
      const { id } = req.params;

      const result = await fetchUsers(id);

      if (!result) {
        return res
          .status(404)
          .json({ message: id ? "User not found" : "No users found" });
      }

      res.status(200).json({
        message: id ? "User fetched successfully" : "Users fetched successfully",
        data: result,
      });
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({
        message: "Internal Server Error",
        error: error.message,
      });
    }
  };
  const UpdateUser = async (request, response) => {
    try {
      const { id } = request.params;
      const result = await userUpdate(id, request.body);

      return response.status(result.status).json({ message: result.message });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Error updating user", error: error.message });
    }
  };

  const DeleteUser = async (request, response) => {
    try {
      const { id } = request.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(400).json({ message: "Invalid user ID format" });
      }

      const result = await userDelete(id);
      response.status(200).json(result);
    } catch (error) {
      response.status(500).json({
        message: "Error deleting user",
        error: error.message,
      });
    }
  };

  const validateOTP = async (request, response) => {
    try {
      const { email, otp } = request.body;

      const result = await optvalidation(email, otp);

      // Validate OTP logic here

      return response.status(200).json({ message: result.message, status: result.status });
    } catch (error) {
      return response.status(500).json({
        message: "Error validating OTP",
        error: error.message,
      });
    }
  };

 
    const result = await userDelete(id);
    response.status(200).json(result);
  } catch (error) {
    response.status(500).json({
      message: "Error deleting user",
      error: error.message,
    });
  }
};

const validateOTP = async (request, response) => {
  try {
    const { email, otp } = request.body;

    const result = await optvalidation(email, otp);

    // Validate OTP logic here

    return response.status(200).json({ message: result.message, status: result.status });
  } catch (error) {
    return response.status(500).json({
      message: "Error validating OTP",
      error: error.message,
    });
  }
};

export {
  registerUser,
  loginUser,
  UpdateUser,
  DeleteUser,
  getAllUsers,
  validateOTP,
  staffMiddleware,
};
