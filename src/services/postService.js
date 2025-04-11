import PostModel from "../models/postModel.js";
import ContactReportModel from "../models/contact_reportsModel.js";
import PaymentHistoryModel from "../models/paymentHistoryModel.js";
import ReviewModel from "../models/reviewModel.js";
import fs from "fs";
import path from "path";

const normalizeTitle = (title) => title.replace(/\s+/g, "").trim().toLowerCase();
const mediaFolder = path.join(process.cwd(), "public/images");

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

// export const updatePostService = async (postId, updatedData) => {
//   try {
//     // Check if title is being updated
//     if (updatedData.title) {
//       const normalizedNewTitle = normalizeTitle(updatedData.title);

//       const existingPosts = await PostModel.find({
//         _id: { $ne: postId }, // Exclude the current post
//       });

//       const isDuplicate = existingPosts.some(
//         (post) => normalizeTitle(post.title) === normalizedNewTitle
//       );

//       if (isDuplicate) {
//         throw new Error("Post title must be unique");
//       }
//     }

//     // Proceed with the update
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


export const updatePostService = async (postId, updatedData, files) => {
  try {
    const post = await PostModel.findById(postId);
    if (!post) {
      // throw new Error("Post not found");
      return {
        success: false,
        message: "Post not found",
        status: 404,
      };
    }

    // Check title uniqueness
    if (updatedData.title) {
      const normalizedNewTitle = normalizeTitle(updatedData.title);
      const existingPosts = await PostModel.find({ _id: { $ne: postId } });

      const isDuplicate = existingPosts.some(
        (p) => normalizeTitle(p.title) === normalizedNewTitle
      );

      if (isDuplicate) {
        throw new Error("Post title must be unique");
      }
    }
    // Handle media update
    // console.log("updatedData.media", updatedData.media);
    if (post.media && post.media.length > 0) {
      // 1. Remove old media files
      post.media.forEach((fileUrl) => {
        const filename = path.basename(fileUrl);
        const filePath = path.join(mediaFolder, filename);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      });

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
      updatedData.media = attachments;
    }

    // Update the DB record
    const updatedPost = await PostModel.findByIdAndUpdate(
      postId,
      { ...updatedData, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );



    return updatedPost;
  } catch (error) {
    throw new Error("Failed to update post: " + error.message);
  }
};





export const deletePostService = async (postId) => {
  try {
    const dependencies = [];

    const post = await PostModel.findById(postId);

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

    const deletemedia = post.media.forEach((fileUrl) => {
      const filename = path.basename(fileUrl);
      const filePath = path.join(mediaFolder, filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });
    console.log("deletemedia", deletemedia);
    if (deletemedia) {
      const result = await PostModel.deleteOne({ _id: postId });
      if (result.deletedCount === 0) {
        return { success: false, message: "Post not found", status: 404 };
      }
    }


    return { success: true, message: "Post deleted successfully", status: 200 };
  } catch (error) {
    throw new Error("Failed to delete post: " + error.message);
  }
};
