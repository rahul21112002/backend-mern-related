import mongoose from "mongoose";

const StateSchema = new mongoose.Schema({
    name: { type: String, required: true },
    countryId: { type: mongoose.Schema.Types.ObjectId, ref: "country" },

},
    {
        timestamps: true, // Automatically adds createdAt and updatedAt
    });



const stateModel = mongoose.model("state_table", StateSchema);

export default stateModel;
