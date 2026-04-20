import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    fileUrl: {
      type: String,
      required: true
    },
    versionName: {
      type: String,
      required: true,
      trim: true
    },
    originalName: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);
