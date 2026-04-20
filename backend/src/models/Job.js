import mongoose from "mongoose";

export const JOB_STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

const jobSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    company: {
      type: String,
      required: true,
      trim: true
    },
    role: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: JOB_STATUSES,
      default: "Applied",
      index: true
    },
    appliedDate: {
      type: Date,
      default: Date.now
    },
    notes: {
      type: String,
      default: "",
      trim: true
    },
    resumeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      default: null
    }
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);
