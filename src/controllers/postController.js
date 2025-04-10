import {
  createPostService,
  getAllPostsService,
  getPostByIdService,
  updatePostService,
  deletePostService,
} from "../services/postService.js";

export const createPostController = async (req, res) => {
  try {
    const postData = req.body;

    // Call the service which handles DB logic
    const result = await createPostService(postData);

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
    const post = await updatePostService(id, updatedData);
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
