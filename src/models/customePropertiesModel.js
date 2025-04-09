import mongoose from "mongoose";

const CustomePropertiesSchema = new mongoose.Schema({

    label: { type: String, required: true, trim: true, },
    name: { type: String, required: true, trim: true, unique: true, },
    type: { type: String, required: true, enum: ["text", "select", "checkbox"], },
    options: { type: [String], default: [], },
    isRequired: { type: Boolean, default: false, },
    isFilterable: { type: Boolean, default: false, },
    defaultValue: { type: String, default: "", },
    size: {
        type: String, default: "medium", // optional: you can define enums like ["small", "medium", "large"]
    },
    placeholder: { type: String, default: "", },
    active: { type: Boolean, default: true, },
    categories: [{ type: mongoose.Schema.Types.ObjectId, ref: "category_table", },],
    meta_data: {
        title: { type: String, trim: true, default: "" },
        description: { type: String, trim: true, default: "" },
        keywords: [{ type: String, trim: true }] // ← array of strings
    },
},
    {
        timestamps: true, // Automatically adds createdAt and updatedAt
    });

const CustomePropertiesModel = mongoose.model("custome_properties_table", CustomePropertiesSchema);

export default CustomePropertiesModel;
