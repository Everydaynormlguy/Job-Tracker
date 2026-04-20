import mongoose from "mongoose";

const reminderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true
    },
    date: {
      type: Date,
      required: true,
      index: true
    },
    type: {
      type: String,
      enum: ["Follow up", "Interview prep", "Send thank you", "Custom"],
      default: "Follow up"
    },
    sentAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

export default mongoose.model("Reminder", reminderSchema);
