import express from "express";
import {
  loginUser,
  registerUser,
  UpdateUser,
  DeleteUser,
  getAllUsers,
  validateOTP,
  staffMiddleware,
  forgot_Password,
  update_Password,
} from "../controllers/userController.js";
import authMiddleware from "../middleware/auth.js";

const userRouter = express.Router();

userRouter.post("/register", staffMiddleware, registerUser);
userRouter.post("/login", loginUser);
userRouter.put("/updateuser/:id", authMiddleware, UpdateUser);
userRouter.delete("/deleteuser/:id", authMiddleware, DeleteUser);
userRouter.get("/getusers/:id?", authMiddleware, getAllUsers);
userRouter.post("/validateOTP", authMiddleware, validateOTP);
userRouter.post("/forgotpassword", forgot_Password);
userRouter.put("/updatepassword", authMiddleware, update_Password);

export default userRouter;
