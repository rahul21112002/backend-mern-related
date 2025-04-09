import express from "express";
import {
  loginUser,
  registerUser,
  UpdateUser,
  DeleteUser,
  getAllUsers,
  validateOTP,
} from "../controllers/userController.js";
import authMiddleware from "../middleware/auth.js";

const userRouter = express.Router();

userRouter.post("/register", authMiddleware, registerUser);
userRouter.post("/login", authMiddleware, loginUser);
userRouter.put("/updateuser/:id", authMiddleware, UpdateUser);
userRouter.delete("/deleteuser/:id", authMiddleware, DeleteUser);
userRouter.get("/getusers/:id?", authMiddleware, getAllUsers);
userRouter.post("/validateOTP", authMiddleware, validateOTP);

export default userRouter;
