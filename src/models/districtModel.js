import mongoose from "mongoose";

const DistrictSchema = new mongoose.Schema({
    name: { type: String, required: true },
    stateId: { type: mongoose.Schema.Types.ObjectId, ref: "state_table" },

},
    {
        timestamps: true, // Automatically adds createdAt and updatedAt
    });



const DistrictModel = mongoose.model("district", DistrictSchema);

export default DistrictModel;
