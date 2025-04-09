import CustomePropertiesModel from "../models/customePropertiesModel.js";



const normalizeName = (name) => name.replace(/\s+/g, "").trim().toLowerCase();

const createCustomeProperties = async (data) => {
    try {
        const normalizedName = normalizeName(data.name);

        // Check for duplicates based on normalized name
        const allProperties = await CustomePropertiesModel.find();
        const exists = allProperties.some(
            (prop) => normalizeName(prop.name) === normalizedName
        );

        if (exists) {
            return {
                message: "CustomeProperties name already exists",
                status: 409,
            };
        }

        const newCustomeProperties = new CustomePropertiesModel(data);
        const result = await newCustomeProperties.save();

        if (result) {
            return {
                message: "CustomeProperties created successfully",
                status: 201,
                result,
            };
        }

    } catch (error) {
        console.error("Error creating CustomeProperties:", error);
        return {
            message: "Internal Server Error",
            status: 500,
            error: error.message,
        };
    }
};



const getCustomeProperties = async (id) => {
    if (id) {
        const singlecustomeProperty = await CustomePropertiesModel.findById(id);
        return singlecustomeProperty || null;
    }

    const CustomeProperties = await CustomePropertiesModel.find();
    return CustomeProperties.length > 0 ? CustomeProperties : null;
};


export const updateCategory = async (id, data) => {
    const normalizedName = normalizeName(data.name);

    const allCategories = await CategoryModel.find({ _id: { $ne: id } });
    const exists = allCategories.some(
        (cat) => normalizeName(cat.name) === normalizedName
    );

    if (exists) {
        throw new Error("Category name must be unique");
    }

    // Update while keeping original format
    return await CategoryModel.findByIdAndUpdate(id, data, { new: true });
};

const customePropertiesUpdate = async (id, data) => {
    try {

        const normalizedName = normalizeName(data.name);

        const allCategories = await CustomePropertiesModel.find({ _id: { $ne: id } });
        const existingCustomeProperties = allCategories.some(
            (cat) => normalizeName(cat.name) === normalizedName
        );

        if (existingCustomeProperties) {
            throw new Error("customeProperty name must be unique");
        }

        // 2. Check if name is changing and already exists in another customeProperties
        if (data.name && data.name !== existingCustomeProperties.name) {
            const nameExists = await CustomePropertiesModel.findOne({
                name: data.name,
                _id: { $ne: id }, // Exclude current customeProperties
            });

            if (nameExists) {
                //   throw new Error("customeProperties name already exists");
                return {
                    message: "CustomeProperties name already exists",
                    status: 409
                }
            }
        }

        // 5. Perform the update
        const result = await CustomePropertiesModel.updateOne(
            { _id: id },
            {
                $set: {
                    ...data,
                    updatedAt: new Date(),
                },
            }
        );

        if (result.matchedCount === 0) {
            throw new Error("CustomeProperty not found");
        }

        return { message: "CustomeProperty updated successfully", status: 200 };
    } catch (error) {
        throw new Error(error.message || "Failed to update CustomeProperty");
    }
};


const customePropertiesDelete = async (id) => {
    try {
        const result = await CustomePropertiesModel.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            //   throw new Error("customeProperties not found");
            return { message: "CustomeProperty not found" };
        }

        return { message: "CustomeProperty deleted successfully" };
    } catch (error) {
        throw new Error("Failed to delete CustomeProperty");
    }
};



export { createCustomeProperties, getCustomeProperties, customePropertiesDelete, customePropertiesUpdate };