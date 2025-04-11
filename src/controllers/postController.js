import {
  createPostService,
  getAllPostsService,
  getPostByIdService,
  updatePostService,
  deletePostService,
} from "../services/postService.js";
import fs from "fs";
import path from "path";
import PostModel from "../models/postModel.js";

export const createPostController = async (req, res) => {
  try {
    const postData = req.body;
    // console.log("req.body:", req.body); // Log the incoming post data
    const result = await createPostService(postData);
    console.log("Post created:", result); // Log the created post


    const files = req.files;
    if (result && files && files.length > 0) {
      const attachments = [];

      for (const file of files) {
        const ext = path.extname(file.originalname);
        const base = path.basename(file.originalname, ext);
        const filename = `${Date.now()}_${base}${ext}`;
        const filePath = path.join("public", "images", filename);

        // Make sure folder exists
        const dirPath = path.dirname(filePath);
        if (!fs.existsSync(dirPath)) {
          fs.mkdirSync(dirPath, { recursive: true });
        }

        // Save file to disk
        fs.writeFileSync(filePath, file.buffer);

        // Store relative path for DB
        attachments.push(`/images/${filename}`);
      }

      // Update DB with all file paths (assuming it's an array field)
      await PostModel.findByIdAndUpdate(result._id, {
        media: attachments, // Use a plural field if multiple
      });

      result.media = attachments;
    }


    // Call the service which handles DB logic

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: result,
    });
  } catch (error) {
    console.error("Post Controller Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Post creation failed",
      error: error.message,
    });
  }
};

export const getAllPostsController = async (req, res) => {
  try {
    const posts = await getAllPostsService();
    res.status(200).json({ success: true, data: posts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getPostByIdController = async (req, res) => {
  const { id } = req.params;
  try {
    const post = await getPostByIdService(id);
    res.status(200).json({ success: true, data: post });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};

export const updatePostController = async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;

  try {
    const post = await updatePostService(id, updatedData, req.files);
    res
      .status(200)
      .json({ success: true, message: "Post updated successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deletePostController = async (req, res) => {
  try {
    const postId = req.params.id;

    const result = await deletePostService(postId);

    // If the service returned a custom status, send that
    if (result?.status && result.status !== 200) {
      return res.status(result.status).json({
        success: false,
        message: result.message,
      });
    }

    // Otherwise, post was deleted successfully
    return res.status(200).json({
      success: true,
      message: result.message || "Post deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
};
