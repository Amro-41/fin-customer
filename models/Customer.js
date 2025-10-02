import mongoose, { Schema } from "mongoose";

const CustomerSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    dateOfBirth: { type: Date, required: true },
    memberNumber: { type: Number, required: true, min: 1, unique: true },
    interests: { type: String, default: "" }, // ex: "movies, football, gym, gaming"
  },
  { timestamps: true }
);

// Reuse model if already compiled (Next.js hot reload safe)
export default mongoose.models.Customer ||
  mongoose.model("Customer", CustomerSchema);

