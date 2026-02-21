import { Schema, model } from "mongoose";

const teacherSchema = new Schema(
    {
        fullName: { type: String, required: true },
        phone: { type: String, required: true, unique: true },
        specialty: { type: String, required: true }
    },
    {
        versionKey: false,
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

teacherSchema.virtual("groups", {
    ref: "Group",
    localField: "_id",
    foreignField: "teacher"
});

export default model("Teacher", teacherSchema);
