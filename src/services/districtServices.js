import districtModel from "../models/districtModel.js";

const createDistrict = async (data) => {
    try {
        const existingDistrict = await districtModel.findOne({ name: data.name });
        if (existingDistrict) {
            return { message: "District name already exists", status: 400 };
        }

        const newDistrict = new districtModel(data);
        await newDistrict.save();
        return { message: "District created Successfully", status: 200 };
    } catch (error) {
        console.error("Error creating District:", error);
        return {
            message: "Failed to create District",
            status: 500,
            error: error.message,
        };
    }
};

const fetchDistrict = async (id) => {
    if (id) {
        const District = await districtModel.findById(id);
        return District || null;
    }

    const Districts = await districtModel.find();
    return Districts.length > 0 ? Districts : null;
};


const districtUpdate = async (id, data) => {
    try {
        // 1. Fetch current package
        const existingDistrict = await districtModel.findById(id);
        if (!existingDistrict) {
            // throw new Error("Package not found");
            return {
                message: "District not found",
                status: 404
            }

        }

        // 2. Check if name is changing and already exists in another package
        if (data.name && data.name !== existingDistrict.name) {
            const nameExists = await districtModel.findOne({
                name: data.name,
                _id: { $ne: id }, // Exclude current package
            });

            if (nameExists) {
                //   throw new Error("Package name already exists");
                return {
                    message: "District name already exists",
                    status: 409
                }
            }
        }

        // 5. Perform the update
        const result = await districtModel.updateOne(
            { _id: id },
            {
                $set: {
                    ...data,
                    updatedAt: new Date(),
                },
            }
        );

        if (result.matchedCount === 0) {
            throw new Error("District not found");
        }

        return { message: "District updated successfully", status: 200 };
    } catch (error) {
        throw new Error(error.message || "Failed to update District");
    }
};



const districtDelete = async (id) => {
    try {
        const result = await districtModel.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            //   throw new Error("User not found");
            return { message: "District not found" };
        }

        return { message: "District deleted successfully" };
    } catch (error) {
        throw new Error("Failed to delete District");
    }
};


export { createDistrict, fetchDistrict, districtDelete, districtUpdate };