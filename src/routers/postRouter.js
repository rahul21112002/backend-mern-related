import express from "express";
import {
  createPostController,
  getAllPostsController,
  getPostByIdController,
  updatePostController,
  deletePostController,
} from "../controllers/postController.js";
import authMiddleware from "../middleware/auth.js";

const PostRouter = express.Router();

PostRouter.post("/createpost", authMiddleware, createPostController);
PostRouter.get("/getposts", authMiddleware, getAllPostsController);
PostRouter.get("/getposts/:id",authMiddleware, getPostByIdController);
PostRouter.put("/updatepost/:id", authMiddleware, updatePostController);
PostRouter.delete("/deletepost/:id", authMiddleware, deletePostController);

export default PostRouter;
