import PostModel from "../models/postModel.js";

export const createPostService = async (postData) => {
  try {
    const post = new PostModel(postData);
    const savedPost = await post.save();
    return savedPost;
  } catch (error) {
    throw new Error(`Post Service Error: ${error.message}`);
  }
};

export const getAllPostsService = async () => {
  try {
    const posts = await PostModel.find();
    return posts;
  } catch (error) {
    throw new Error("Failed to fetch posts: " + error.message);
  }
};

export const getPostByIdService = async (postId) => {
  try {
    const post = await PostModel.findById(postId);
    if (!post) throw new Error("Post not found");
    return post;
  } catch (error) {
    throw new Error("Failed to fetch post: " + error.message);
  }
};

export const updatePostService = async (postId, updatedData) => {
  try {
    const updatedPost = await PostModel.findByIdAndUpdate(
      postId,
      { ...updatedData, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    if (!updatedPost) {
      throw new Error("Post not found");
    }

    return updatedPost;
  } catch (error) {
    throw new Error("Failed to update post: " + error.message);
  }
};

export const deletePostService = async (postId) => {
  try {
    const deletedPost = await PostModel.findByIdAndDelete(postId);

    if (!deletedPost) {
      throw new Error("Post not found");
    }

    return deletedPost;
  } catch (error) {
    throw new Error("Failed to delete post: " + error.message);
  }
};
