import asyncHandler from "express-async-handler";
import * as reminderService from "../services/reminderService.js";

export const listReminders = asyncHandler(async (req, res) => {
  const reminders = await reminderService.listReminders(req.user._id);
  res.json(reminders);
});

export const createReminder = asyncHandler(async (req, res) => {
  const { jobId, date, type } = req.body;

  if (!jobId || !date) {
    res.status(400);
    throw new Error("Job and date are required.");
  }

  const reminder = await reminderService.createReminder(req.user._id, { jobId, date, type });
  res.status(201).json(reminder);
});

export const updateReminder = asyncHandler(async (req, res) => {
  const reminder = await reminderService.updateReminder(req.user._id, req.params.id, req.body);
  res.json(reminder);
});

export const deleteReminder = asyncHandler(async (req, res) => {
  await reminderService.deleteReminder(req.user._id, req.params.id);
  res.status(204).send();
});
