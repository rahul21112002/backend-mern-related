import countryModel from "../models/countryModel.js";

const createCountry = async (data) => {
    try {
        const existingCountry = await countryModel.findOne({ name: data.name });
        if (existingCountry) {
            return { message: "Country name already exists", status: 400 };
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
        // 1. Fetch current package
        const existingCountry = await countryModel.findById(id);
        if (!existingCountry) {
            // throw new Error("Package not found");
            return {
                message: "country not found",
                status: 404
            }

        }

        // 2. Check if name is changing and already exists in another package
        if (data.name && data.name !== existingCountry.name) {
            const nameExists = await countryModel.findOne({
                name: data.name,
                _id: { $ne: id }, // Exclude current package
            });

            if (nameExists) {
                //   throw new Error("Package name already exists");
                return {
                    message: "Country name already exists",
                    status: 409
                }
            }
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



const countryDelete = async (id) => {
    try {
        const result = await countryModel.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            //   throw new Error("User not found");
            return { message: "country not found" };
        }

        return { message: "country deleted successfully" };
    } catch (error) {
        throw new Error("Failed to delete country");
    }
};


export { createCountry, fetchCountry, countryDelete, countryUpdate };