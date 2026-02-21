import { Schema, model } from "mongoose";

const courseSchema = new Schema(
    {
        title: { type: String, required: true, unique: true },
        price: { type: Number, required: true },
        duration: { type: Number, required: true }
    },
    {
        versionKey: false,
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

courseSchema.virtual("groups", {
    ref: "Group",
    localField: "_id",
    foreignField: "course"
});

export default model("Course", courseSchema);
