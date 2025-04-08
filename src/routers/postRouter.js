import express from "express";
import {
  createPostController,
  getAllPostsController,
  getPostByIdController,
  updatePostController,
  deletePostController,
} from "../controllers/postController.js";

const PostRouter = express.Router();

PostRouter.post("/create", createPostController);
PostRouter.get("/getposts", getAllPostsController);
PostRouter.get("/getposts/:id", getPostByIdController);
PostRouter.put("/updatepost/:id", updatePostController);
PostRouter.delete("/deletepost/:id", deletePostController);

export default PostRouter;
