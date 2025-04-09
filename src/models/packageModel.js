import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        description: { type: String, trim: true, },
        price: { type: Number, required: true, },
        durationOptions: [
            {
                days: { type: Number, required: true },
                price: { type: Number, required: true, },
            },
        ],
        recommended: { type: Boolean, default: false, },
        color: { type: String, trim: true, },
        fontColor: { type: String, trim: true, },
        isHidden: { type: Boolean, default: false, },
        features: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Package_features", // This assumes your feature model is named 'package_features'
            },
        ],
        meta_data: {
            title: { type: String, trim: true },
            description: { type: String, trim: true },
            keywords: [{ type: String, trim: true }] // ← array of strings
        }
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt
    }
);

const PackageSchemaModel = mongoose.model("package_table", packageSchema);

export default PackageSchemaModel;



