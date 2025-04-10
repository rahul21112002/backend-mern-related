import PostModel from "../models/postModel.js";
import ContactReportModel from "../models/contact_reportsModel.js";
import PaymentHistoryModel from "../models/paymentHistoryModel.js";
import ReviewModel from "../models/reviewModel.js";

const normalizeTitle = (title) =>
  title.replace(/\s+/g, "").trim().toLowerCase();

// export const createPostService = async (postData) => {
//   try {
//     const post = new PostModel(postData);
//     const savedPost = await post.save();
//     return savedPost;
//   } catch (error) {
//     throw new Error(`Post Service Error: ${error.message}`);
//   }
// };

export const createPostService = async (postData) => {
  try {
    const normalizedTitle = normalizeTitle(postData.title);

    // Get all posts and check for existing normalized title
    const existingPosts = await PostModel.find();
    const isDuplicate = existingPosts.some(
      (post) => normalizeTitle(post.title) === normalizedTitle
    );

    if (isDuplicate) {
      throw new Error("Post title must be unique");
    }

    // Save post as entered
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

// export const updatePostService = async (postId, updatedData) => {
//   try {
//     const updatedPost = await PostModel.findByIdAndUpdate(
//       postId,
//       { ...updatedData, updatedAt: Date.now() },
//       { new: true, runValidators: true }
//     );

//     if (!updatedPost) {
//       throw new Error("Post not found");
//     }

//     return updatedPost;
//   } catch (error) {
//     throw new Error("Failed to update post: " + error.message);
//   }
// };

export const updatePostService = async (postId, updatedData) => {
  try {
    // Check if title is being updated
    if (updatedData.title) {
      const normalizedNewTitle = normalizeTitle(updatedData.title);

      const existingPosts = await PostModel.find({
        _id: { $ne: postId }, // Exclude the current post
      });

      const isDuplicate = existingPosts.some(
        (post) => normalizeTitle(post.title) === normalizedNewTitle
      );

      if (isDuplicate) {
        throw new Error("Post title must be unique");
      }
    }

    // Proceed with the update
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

// export const deletePostService = async (postId) => {
//   try {
//     const deletedPost = await PostModel.findByIdAndDelete(postId);

//     if (!deletedPost) {
//       throw new Error("Post not found");
//     }

//     return deletedPost;
//   } catch (error) {
//     throw new Error("Failed to delete post: " + error.message);
//   }
// };

// export const deletePostService = async (postId) => {
//   try {

//     const contactExists = await ContactReportModel.findOne({ postId });
//     const paymentExists = await PaymentHistoryModel.findOne({ postId });
//     const reviewExists = await ReviewModel.findOne({ postId });

//     if (contactExists || paymentExists || reviewExists) {
//       return {
//         message:
//           "Post cannot be deleted. Contact reports or payments or reviews may exist in other collections.",
//         status: 400,
//       };
//     }

//     // Proceed to delete if no references found
//     const result = await PostModel.deleteOne({ _id: postId });

//     if (result.deletedCount === 0) {
//       return { message: "Post not found", status: 404 };
//     }

//     return { message: "Post deleted successfully", status: 200 };
//   } catch (error) {
//     throw new Error("Failed to delete post");
//   }
// };

export const deletePostService = async (postId) => {
  try {
    const dependencies = [];

    const contactExists = await ContactReportModel.findOne({ postId });
    if (contactExists) dependencies.push("ContactReport");

    const paymentExists = await PaymentHistoryModel.findOne({ postId });
    if (paymentExists) dependencies.push("PaymentHistory");

    const reviewExists = await ReviewModel.findOne({ postId });
    if (reviewExists) dependencies.push("Review");

    if (dependencies.length > 0) {
      return {
        success: false,
        message: `Post cannot be deleted. It is referenced in: ${dependencies.join(
          ", "
        )}.`,
        status: 400,
      };
    }

    const result = await PostModel.deleteOne({ _id: postId });

    if (result.deletedCount === 0) {
      return { success: false, message: "Post not found", status: 404 };
    }

    return { success: true, message: "Post deleted successfully", status: 200 };
  } catch (error) {
    throw new Error("Failed to delete post: " + error.message);
  }
};
