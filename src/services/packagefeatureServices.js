import featureModel from "../models/package_featuresModel.js";
import PackageSchemaModel from "../models/packageModel.js";

import fs from "fs";
import path from "path";




const featureCreate = async (data) => {
  try {

    // Optional: Check if item with same name exists (if uniqueness is needed)
    const existingItem = await featureModel.findOne({ name: data.name });


    if (existingItem) {
      return {
        message: "Item with the same name already exists",
        status: 409,
      };
    }
    const parsedDurations = typeof data.durations === "string"
      ? JSON.parse(data.durations)
      : data.durations;

    // Create and save the new item
    const newItem = new featureModel({
      name: data.name,
      // attachment: data.attachment,
      durations: parsedDurations, // Make sure it's an array of { days, price }
      status: data.status,
    });

    const result = await newItem.save();

    return {
      message: "Item created successfully",
      status: 201,
      result,
    };

  } catch (error) {
    console.error("Error creating item:", error);
    return {
      message: "Internal Server Error",
      status: 500,
      error: error.message,
    };
  }
};

const getFeatures = async (id) => {
  if (id) {
    const feature = await featureModel.findById(id);
    return feature || null;
  }

  const features = await featureModel.find();
  return features.length > 0 ? features : null;
};
const featureUpdate = async (id, data, file) => {
  try {
    // 1. Fetch current feature
    const existingFeature = await featureModel.findById(id);
    if (!existingFeature) {
      // throw new Error("Feature not found");
      return {
        message: "Feature not found",
        status: 404
      }
    }

    // 2. Check for duplicate name (exclude current record)
    if (data.name && data.name !== existingFeature.name) {
      const nameExists = await featureModel.findOne({
        name: data.name,
        _id: { $ne: id },
      });

      if (nameExists) {
        // throw new Error("Feature with the same name already exists");
        return {
          message: "Feature with the same name already exists",
          status: 409,
        }
      }
    }

    // 3. Parse durations if needed
    const parsedDurations = typeof data.durations === "string"
      ? JSON.parse(data.durations)
      : data.durations;

    // 4. Prepare attachment (if file is uploaded)
    let newAttachment = existingFeature.attachment;

    if (file) {
      const ext = path.extname(file.originalname);
      const base = path.basename(file.originalname, ext);
      const filename = `${base}-${Date.now()}${ext}`;
      const imagesDir = path.join("public", "images");

      // Ensure folder exists
      if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
      }

      // Save new file
      const newFilePath = path.join(imagesDir, filename);
      fs.writeFileSync(newFilePath, file.buffer);

      newAttachment = `/images/${filename}`;
    }

    // 5. Update DB
    const result = await featureModel.findByIdAndUpdate(
      id,
      {
        name: data.name,
        durations: parsedDurations,
        status: data.status,
        attachment: newAttachment,
        updatedAt: new Date(),
      },
      { new: true } // return updated doc
    );
    console.log(result);
    // 6. If DB update was successful and file was changed, delete old one
    if (file && existingFeature.attachment) {
      const oldPath = path.join("public", existingFeature.attachment);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    return {
      message: "Feature updated successfully",
      status: 200,
      result,
    };
  } catch (error) {
    console.error("Error updating feature:", error);
    return {
      message: "Failed to update feature",
      status: 500,
      error: error.message,
    };
  }
};

// const featureDelete = async (id) => {
//   try {
//     const result = await featureModel.deleteOne({ _id: id });

//     if (result.deletedCount === 0) {
//       //   throw new Error("feature not found");
//       return { message: "feature not found" };
//     }

//     return { message: "feature deleted successfully" };
//   } catch (error) {
//     throw new Error("Failed to delete feature");
//   }
// };

const featureDelete = async (id) => {
  try {
    // Check if any Packages exist for this packagefeatures
    const linkedPackages = await PackageSchemaModel.findOne({ features: id });

    if (linkedPackages) {
      return {
        message: "Cannot delete packagefeatures. Packages are linked to this packagefeatures.",
        status: 400,
      };
    }
    const existingFeature = await featureModel.findById(id);
    if (existingFeature) {
      // If the feature has an attachment, delete it from the filesystem
      if (existingFeature.attachment) {
        const filePath = path.join("public", existingFeature.attachment);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
    }
    // Proceed to delete
    const result = await featureModel.deleteOne({ _id: id });

    if (result.deletedCount === 0) {
      return { message: "packagefeatures not found", status: 404 };
    }

    return { message: "packagefeatures deleted successfully", status: 200 };
  } catch (error) {
    return {
      message: "Failed to delete packagefeatures",
      status: 500,
      error: error.message,
    };
  }
};



export {
  featureCreate,
  getFeatures,
  featureUpdate,
  featureDelete
};