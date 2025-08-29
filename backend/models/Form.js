import mongoose from "mongoose";

const formSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    photo: { type: String }, // store image URL
    place: { type: String, required: true },
    aadhaarImage: { type: String },
    panImage: { type: String },
    phoneNumber: { type: String, required: true },
    emailId: { type: String, required: true, unique: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Form", formSchema);
