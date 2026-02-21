import { Schema, Types, model } from "mongoose";

const studentSchema = new Schema(
    {
        fullName: { type: String, required: true },
        phone: { type: String, required: true, unique: true },
        age: { type: Number, required: true },
        group: { type: Types.ObjectId, ref: "Group", required: true },
        createdAt: { type: Date, default: Date.now }
    },
    {
        versionKey: false,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

studentSchema.virtual("payments", {
    ref: "Payment",
    localField: "_id",
    foreignField: "student"
});

export default model("Student", studentSchema);
