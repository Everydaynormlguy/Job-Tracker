import asyncHandler from "express-async-handler";
import * as resumeService from "../services/resumeService.js";

export const listResumes = asyncHandler(async (req, res) => {
  const resumes = await resumeService.listResumes(req.user._id);
  res.json(resumes);
});

export const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("Resume file is required.");
  }

  const apiBase = process.env.API_BASE_URL || `${req.protocol}://${req.get("host")}`;
  const resume = await resumeService.createResume({
    userId: req.user._id,
    versionName: req.body.versionName || req.file.originalname,
    originalName: req.file.originalname,
    fileUrl: `${apiBase}/uploads/${req.file.filename}`
  });

  res.status(201).json(resume);
});

export const deleteResume = asyncHandler(async (req, res) => {
  await resumeService.deleteResume(req.user._id, req.params.id);
  res.status(204).send();
});
