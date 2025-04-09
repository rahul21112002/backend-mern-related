import reviewModel from "../models/reviewModel.js";

const createReview = async (data) => {
    try {
        // const existingCity = await reviewModel.findOne({ name: data.name });
        // if (existingCity) {
        //     return { message: "City name already exists", status: 400 };
        // }

        const newCity = new reviewModel(data);
        await newCity.save();
        return { message: "review submitted Successfully", status: 200 };
    } catch (error) {
        console.error("Error submitted review:", error);
        return {
            message: "Failed to submit review",
            status: 500,
            error: error.message,
        };
    }
};

const fetchReview = async (id) => {
    if (id) {
        const Review = await reviewModel.findById(id);
        return Review || null;
    }

    const Reviews = await reviewModel.find();
    return Reviews.length > 0 ? Reviews : null;
};


const reviewUpdate = async (id, data) => {
    try {
        // 1. Fetch current package
        // const existingCity = await reviewModel.findById(id);
        // if (!existingCity) {
        //     // throw new Error("Package not found");
        //     return {
        //         message: "City not found",
        //         status: 404
        //     }

        // }

        // 2. Check if name is changing and already exists in another package
        // if (data.name && data.name !== existingCity.name) {
        //     const nameExists = await reviewModel.findOne({
        //         name: data.name,
        //         _id: { $ne: id }, // Exclude current package
        //     });

        //     if (nameExists) {
        //         //   throw new Error("Package name already exists");
        //         return {
        //             message: "City name already exists",
        //             status: 409
        //         }
        //     }
        // }

        // 5. Perform the update
        const result = await reviewModel.updateOne(
            { _id: id },
            {
                $set: {
                    ...data,
                    updatedAt: new Date(),
                },
            }
        );

        if (result.matchedCount === 0) {
            throw new Error("review not found");
        }

        return { message: "review updated successfully", status: 200 };
    } catch (error) {
        throw new Error(error.message || "Failed to update review");
    }
};



const reviewDelete = async (id) => {
    try {
        const result = await reviewModel.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            //   throw new Error("User not found");
            return { message: "review not found" };
        }

        return { message: "review deleted successfully" };
    } catch (error) {
        throw new Error("Failed to delete review");
    }
};


export { createReview, fetchReview, reviewDelete, reviewUpdate };