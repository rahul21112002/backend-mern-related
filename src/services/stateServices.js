import stateModel from "../models/stateModel.js";
import cityModel from "../models/cityModel.js"; 
import postModel from "../models/postModel.js"; // Import the post model

const normalizeName = (name) => name.replace(/\s+/g, "").trim().toLowerCase();

const createState = async (data) => {
  try {
    const normalizedName = normalizeName(data.name);

    // Check for duplicates based on normalized name
    const allProperties = await stateModel.find();
    const exists = allProperties.some(
      (prop) => normalizeName(prop.name) === normalizedName
    );

    if (exists) {
      return {
        message: "State name already exists",
        status: 409,
      };
    }

    const newState = new stateModel(data);
    await newState.save();
    return { message: "State created Successfully", status: 200 };
  } catch (error) {
    console.error("Error creating State:", error);
    return {
      message: "Failed to create State",
      status: 500,
      error: error.message,
    };
  }
};

const fetchState = async (id) => {
  if (id) {
    const State = await stateModel.findById(id);
    return State || null;
  }

  const states = await stateModel.find();
  return states.length > 0 ? states : null;
};

const stateUpdate = async (id, data) => {
  try {
    const existingState = await stateModel.findById(id);
    if (!existingState) {
      return {
        message: "state not found",
        status: 404,
      };
    }

    // Normalize the new name
    const normalizedName = normalizeName(data.name);

    // Check for duplicate category name (excluding current id) with normalization
    const duplicateState = await stateModel
      .findOne({
        _id: { $ne: id },
      })
      .lean();

    if (
      duplicateState &&
      normalizeName(duplicateState.name) === normalizedName
    ) {
      return {
        message: "state name must be unique",
        status: 409,
      };
    }

    // 5. Perform the update
    const result = await stateModel.updateOne(
      { _id: id },
      {
        $set: {
          ...data,
          updatedAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      throw new Error("state not found");
    }

    return { message: "state updated successfully", status: 200 };
  } catch (error) {
    throw new Error(error.message || "Failed to update state");
  }
};

// const stateDelete = async (id) => {
//   try {
//     const result = await stateModel.deleteOne({ _id: id });

//     if (result.deletedCount === 0) {
//       //   throw new Error("User not found");
//       return { message: "state not found" };
//     }

//     return { message: "state deleted successfully" };
//   } catch (error) {
//     throw new Error("Failed to delete state");
//   }
// };

const stateDelete = async (id) => {
  try {
    const dependencies = [];

    const cityExists = await cityModel.findOne({ stateId: id });
    const postExists = await postModel.findOne({ "location.state": id });

    if (cityExists) dependencies.push("City");
    if (postExists) dependencies.push("Post");

    if (dependencies.length > 0) {
      return {
        status: 400,
        message: `State cannot be deleted. Dependencies exist in: ${dependencies.join(", ")}`,
      };
    }

    const result = await stateModel.deleteOne({ _id: id });

    if (result.deletedCount === 0) {
      return { status: 404, message: "State not found" };
    }

    return { status: 200, message: "State deleted successfully" };
  } catch (error) {
    throw new Error("Failed to delete state");
  }
};


export { createState, fetchState, stateDelete, stateUpdate };
