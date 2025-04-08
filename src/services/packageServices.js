import PackageSchemaModel from "../models/packageModel.js";



const createPackage = async (data) => {
    try {
        // Check if a package with the same name already exists
        const existingPackage = await PackageSchemaModel.findOne({ name: data.name });

        if (existingPackage) {
            return {
                message: "Package name already exists",
                status: 409,
            };
        }

        // Parse durationOptions if it's sent as a string
        let parsedDurations = data.durationOptions;
        if (typeof parsedDurations === "string") {
            parsedDurations = JSON.parse(parsedDurations);
        }

        const newPackage = new PackageSchemaModel({
            name: data.name,
            description: data.description,
            price: data.price,
            durationOptions: parsedDurations,
            recommended: data.recommended,
            color: data.color,
            fontColor: data.fontColor,
            isHidden: data.isHidden,
            features: data.features, // Array of ObjectIds
            meta_data: data.meta_data
        });

        const result = await newPackage.save();
        if (result) {
            return {
                message: "Package created successfully",
                status: 201,
                result,
            };
        }

    } catch (error) {
        console.error("Error creating package:", error);
        return {
            message: "Internal Server Error",
            status: 500,
            error: error.message,
        };
    }
};


const getPackage = async (id) => {
    if (id) {
        const singlepackage = await PackageSchemaModel.findById(id);
        return singlepackage || null;
    }

    const packages = await PackageSchemaModel.find();
    return packages.length > 0 ? packages : null;
};

const packageUpdate = async (id, data) => {
    try {
        // 1. Fetch current package
        const existingPackage = await PackageSchemaModel.findById(id);
        if (!existingPackage) {
            // throw new Error("Package not found");
            return {
                message: "Package not found",
                status: 404
            }

        }

        // 2. Check if name is changing and already exists in another package
        if (data.name && data.name !== existingPackage.name) {
            const nameExists = await PackageSchemaModel.findOne({
                name: data.name,
                _id: { $ne: id }, // Exclude current package
            });

            if (nameExists) {
                //   throw new Error("Package name already exists");
                return {
                    message: "Package name already exists",
                    status: 409
                }
            }
        }

        // 5. Perform the update
        const result = await PackageSchemaModel.updateOne(
            { _id: id },
            {
                $set: {
                    ...data,
                    updatedAt: new Date(),
                },
            }
        );

        if (result.matchedCount === 0) {
            throw new Error("Package not found");
        }

        return { message: "Package updated successfully", status: 200 };
    } catch (error) {
        throw new Error(error.message || "Failed to update package");
    }
};


const packageDelete = async (id) => {
    try {
        const result = await PackageSchemaModel.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            //   throw new Error("package not found");
            return { message: "package not found" };
        }

        return { message: "package deleted successfully" };
    } catch (error) {
        throw new Error("Failed to delete package");
    }
};



export { createPackage, getPackage, packageDelete, packageUpdate };