import Job from "../models/Job.js";
import Resume from "../models/Resume.js";

export const listResumes = (userId) => Resume.find({ userId }).sort({ createdAt: -1 });

export const createResume = ({ userId, fileUrl, versionName, originalName }) =>
  Resume.create({ userId, fileUrl, versionName, originalName });

export const deleteResume = async (userId, resumeId) => {
  const resume = await Resume.findOneAndDelete({ _id: resumeId, userId });

  if (!resume) {
    const error = new Error("Resume not found.");
    error.statusCode = 404;
    throw error;
  }

  await Job.updateMany({ userId, resumeId }, { $set: { resumeId: null } });
  return resume;
};
