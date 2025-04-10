import countryModel from "../models/countryModel.js";
import stateModel from "../models/stateModel.js";
import PostModel from "../models/postModel.js"; 

const normalizeName = (name) => name.replace(/\s+/g, "").trim().toLowerCase();

const createCountry = async (data) => {
  try {
    const normalizedName = normalizeName(data.name);

    // Check for duplicates based on normalized name
    const allProperties = await countryModel.find();
    const exists = allProperties.some(
      (prop) => normalizeName(prop.name) === normalizedName
    );

    if (exists) {
      return {
        message: "Country name already exists",
        status: 409,
      };
    }
    const newCountry = new countryModel(data);
    await newCountry.save();
    return { message: "Country created Successfully", status: 200 };
  } catch (error) {
    console.error("Error creating country:", error);
    return {
      message: "Failed to create country",
      status: 500,
      error: error.message,
    };
  }
};

const fetchCountry = async (id) => {
  if (id) {
    const country = await countryModel.findById(id);
    return country || null;
  }

  const countries = await countryModel.find();
  return countries.length > 0 ? countries : null;
};

const countryUpdate = async (id, data) => {
  try {
    const existingCountry = await countryModel.findById(id);
    if (!existingCountry) {
      return {
        message: "country not found",
        status: 404,
      };
    }

    // Normalize the new name
    const normalizedName = normalizeName(data.name);

    // Check for duplicate category name (excluding current id) with normalization
    const duplicatecountry = await countryModel
      .findOne({
        _id: { $ne: id },
      })
      .lean();

    if (
      duplicatecountry &&
      normalizeName(duplicatecountry.name) === normalizedName
    ) {
      return {
        message: "country name must be unique",
        status: 409,
      };
    }

    // 5. Perform the update
    const result = await countryModel.updateOne(
      { _id: id },
      {
        $set: {
          ...data,
          updatedAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      throw new Error("Country not found");
    }

    return { message: "Country updated successfully", status: 200 };
  } catch (error) {
    throw new Error(error.message || "Failed to update Country");
  }
};

// const countryDelete = async (id) => {
//     try {
//         const result = await countryModel.deleteOne({ _id: id });

//         if (result.deletedCount === 0) {
//             //   throw new Error("User not found");
//             return { message: "country not found" };
//         }

//         return { message: "country deleted successfully" };
//     } catch (error) {
//         throw new Error("Failed to delete country");
//     }
// };

const countryDelete = async (id) => {
  try {
    const dependencies = [];

    const stateExists = await stateModel.findOne({ countryId: id });
    const postExists = await PostModel.findOne({ "location.country": id });

    if (stateExists) dependencies.push("State");
    if (postExists) dependencies.push("Post");

    if (dependencies.length > 0) {
      return {
        message: `Country cannot be deleted. It is referenced in: ${dependencies.join(
          ", "
        )}`,
        status: 400,
      };
    }

    const result = await countryModel.deleteOne({ _id: id });

    if (result.deletedCount === 0) {
      return { message: "Country not found", status: 404 };
    }

    return { message: "Country deleted successfully", status: 200 };
  } catch (error) {
    throw new Error("Failed to delete country");
  }
};

export { createCountry, fetchCountry, countryDelete, countryUpdate };
