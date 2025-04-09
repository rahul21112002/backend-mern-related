import mongoose from 'mongoose'

const ReviewSchema = new mongoose.Schema({
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "post_table", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "users_table", required: true, },
    comment: { type: String, required: true, },
    rating: { type: Number, required: true, },
    status: { type: String, required: true, },
    description: { type: String, required: false },
    meta_data: {
        title: { type: String, required: false },
        description: { type: String, required: false },
        keywords: [{ type: String, required: false }],
    },
},
    {
        timestamps: true
    })

const ReviewModel = mongoose.model('review_table', ReviewSchema);

export default ReviewModel;