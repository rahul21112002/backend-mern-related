import mongoose from "mongoose";

const CountrySchema = new mongoose.Schema({
    name: { type: String, required: true },

},
    {
        timestamps: true, // Automatically adds createdAt and updatedAt
    });



const countryModel = mongoose.model("country", CountrySchema);

export default countryModel;
