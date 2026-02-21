import { Schema, Types, model } from "mongoose";

const groupSchema = new Schema(
    {
        name: { type: String, required: true, unique: true },
        course: { type: Types.ObjectId, ref: "Course", required: true },
        teacher: { type: Types.ObjectId, ref: "Teacher", required: true },
        startDate: { type: Date, default: Date.now },
        isActive: { type: Boolean, default: true }
    },
    {
        versionKey: false,
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

groupSchema.virtual("students", {
    ref: "Student",
    localField: "_id",
    foreignField: "group"
});

export default model("Group", groupSchema);
