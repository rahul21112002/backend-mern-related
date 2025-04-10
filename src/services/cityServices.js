import cityModel from "../models/cityModel.js";
import PostModel from "../models/postModel.js"; // Adjust the import based on your project structure


const normalizeName = (name) => name.replace(/\s+/g, "").trim().toLowerCase();


const createCity = async (data) => {
    try {
        const normalizedName = normalizeName(data.name);

        // Check for duplicates based on normalized name
        const allProperties = await cityModel.find();
        const exists = allProperties.some(
            (prop) => normalizeName(prop.name) === normalizedName
        );

        if (exists) {
            return {
                message: "City name already exists",
                status: 409,
            };
        }

        const newCity = new cityModel(data);
        await newCity.save();
        return { message: "City created Successfully", status: 200 };
    } catch (error) {
        console.error("Error creating City:", error);
        return {
            message: "Failed to create City",
            status: 500,
            error: error.message,
        };
    }
};

const fetchCity = async (id) => {
    if (id) {
        const City = await cityModel.findById(id);
        return City || null;
    }

    const Cities = await cityModel.find();
    return Cities.length > 0 ? Cities : null;
};


const cityUpdate = async (id, data) => {
    try {
        // 1. Fetch current city
        const existingCity = await cityModel.findById(id);
        if (!existingCity) {
            return {
                message: "City not found",
                status: 404,
            };
        }

        // Normalize the new name
        const normalizedName = normalizeName(data.name);

        // Check for duplicate category name (excluding current id) with normalization
        const duplicateCity = await cityModel.findOne({
            _id: { $ne: id },
        }).lean();

        if (duplicateCity && normalizeName(duplicateCity.name) === normalizedName) {
            return {
                message: "City name must be unique",
                status: 409,
            };
        }


        // 5. Perform the update
        const result = await cityModel.updateOne(
            { _id: id },
            {
                $set: {
                    ...data,
                    updatedAt: new Date(),
                },
            }
        );

        if (result.matchedCount === 0) {
            throw new Error("City not found");
        }

        return { message: "City updated successfully", status: 200 };
    } catch (error) {
        throw new Error(error.message || "Failed to update City");
    }
};



// const cityDelete = async (id) => {
//     try {
//         const result = await cityModel.deleteOne({ _id: id });

//         if (result.deletedCount === 0) {
//             //   throw new Error("User not found");
//             return { message: "City not found" };
//         }

//         return { message: "City deleted successfully" };
//     } catch (error) {
//         throw new Error("Failed to delete City");
//     }
// };




const cityDelete = async (id) => {
    try {
      const dependencies = [];
  
      const postExists = await PostModel.findOne({ "location.city": id }); // 🔁 Change 'PostModel' and field name if needed
      if (postExists) dependencies.push("Post");
  
      if (dependencies.length > 0) {
        return {
          success: false,
          message: `City cannot be deleted. It is referenced in: ${dependencies.join(", ")}.`,
          status: 400,
        };
      }
  
      const result = await cityModel.deleteOne({ _id: id });
  
      if (result.deletedCount === 0) {
        return { success: false, message: "City not found", status: 404 };
      }
  
      return { success: true, message: "City deleted successfully", status: 200 };
    } catch (error) {
      throw new Error("Failed to delete City: " + error.message);
    }
  };
  

export { createCity, fetchCity, cityDelete, cityUpdate };