import stateModel from "../models/stateModel.js";

const createState = async (data) => {
    try {
        const existingState = await stateModel.findOne({ name: data.name });
        if (existingState) {
            return { message: "State name already exists", status: 400 };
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
        // 1. Fetch current package
        const existingState = await stateModel.findById(id);
        if (!existingState) {
            // throw new Error("Package not found");
            return {
                message: "state not found",
                status: 404
            }

        }

        // 2. Check if name is changing and already exists in another package
        if (data.name && data.name !== existingState.name) {
            const nameExists = await stateModel.findOne({
                name: data.name,
                _id: { $ne: id }, // Exclude current package
            });

            if (nameExists) {
                //   throw new Error("Package name already exists");
                return {
                    message: "state name already exists",
                    status: 409
                }
            }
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



const stateDelete = async (id) => {
    try {
        const result = await stateModel.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            //   throw new Error("User not found");
            return { message: "state not found" };
        }

        return { message: "state deleted successfully" };
    } catch (error) {
        throw new Error("Failed to delete state");
    }
};


export { createState, fetchState, stateDelete, stateUpdate };