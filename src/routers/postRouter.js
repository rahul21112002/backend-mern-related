import express from "express";
import multer from "multer";

import {
  createPostController,
  getAllPostsController,
  getPostByIdController,
  updatePostController,
  deletePostController,
} from "../controllers/postController.js";
import authMiddleware from "../middleware/auth.js";

const storage = multer.memoryStorage();
const upload = multer({ storage });

const PostRouter = express.Router();

PostRouter.post("/createpost", authMiddleware, upload.array("media"), createPostController);
PostRouter.get("/getposts", authMiddleware, getAllPostsController);
PostRouter.get("/getposts/:id", authMiddleware, getPostByIdController);
PostRouter.put("/updatepost/:id", authMiddleware, upload.array("media"), updatePostController);
PostRouter.delete("/deletepost/:id", authMiddleware, deletePostController);

export default PostRouter;
