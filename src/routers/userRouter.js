import express from "express";
import {
  loginUser,
  registerUser,
  UpdateUser,
  DeleteUser,
  getAllUsers,
  validateOTP,
} from "../controllers/userController.js";
import { validateUser } from "../services/userServices.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
// userRouter.get('/users/:email?/:createdBy?',GetUser)
// userRouter.get('/getuser/:id',GetUser)
userRouter.put("/updateuser/:id", UpdateUser);
userRouter.delete("/deleteuser/:id", DeleteUser);
userRouter.get("/getallusers/:id?", getAllUsers);
userRouter.post("/validateOTP", validateOTP);

export default userRouter;
