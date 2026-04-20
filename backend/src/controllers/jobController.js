import asyncHandler from "express-async-handler";
import { JOB_STATUSES } from "../models/Job.js";
import * as jobService from "../services/jobService.js";

const normalizeJobPayload = (body) => ({
  company: body.company,
  role: body.role,
  status: body.status,
  appliedDate: body.appliedDate,
  notes: body.notes,
  resumeId: body.resumeId || null
});

export const listJobs = asyncHandler(async (req, res) => {
  const jobs = await jobService.listJobs(req.user._id);
  res.json(jobs);
});

export const createJob = asyncHandler(async (req, res) => {
  const payload = normalizeJobPayload(req.body);

  if (!payload.company || !payload.role) {
    res.status(400);
    throw new Error("Company and role are required.");
  }

  if (payload.status && !JOB_STATUSES.includes(payload.status)) {
    res.status(400);
    throw new Error("Invalid job status.");
  }

  const job = await jobService.createJob(req.user._id, payload);
  res.status(201).json(job);
});

export const updateJob = asyncHandler(async (req, res) => {
  const payload = normalizeJobPayload(req.body);

  if (payload.status && !JOB_STATUSES.includes(payload.status)) {
    res.status(400);
    throw new Error("Invalid job status.");
  }

  const job = await jobService.updateJob(req.user._id, req.params.id, payload);
  res.json(job);
});

export const deleteJob = asyncHandler(async (req, res) => {
  await jobService.deleteJob(req.user._id, req.params.id);
  res.status(204).send();
});

export const analytics = asyncHandler(async (req, res) => {
  const data = await jobService.getAnalytics(req.user._id);
  res.json(data);
});

export const insights = asyncHandler(async (req, res) => {
  const data = await jobService.getInsights(req.user._id);
  res.json({ insights: data });
});
