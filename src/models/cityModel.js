import mongoose from "mongoose";

const CitySchema = new mongoose.Schema({
    name: { type: String, required: true },
    stateId: { type: mongoose.Schema.Types.ObjectId, ref: "state_table" },
    meta_data: {
        title: { type: String, required: false },
        description: { type: String, required: false },
        keywords: [{ type: String, required: false }],
    },

},
    {
        timestamps: true, // Automatically adds createdAt and updatedAt
    });



const CityModel = mongoose.model("city_table", CitySchema);

export default CityModel;
