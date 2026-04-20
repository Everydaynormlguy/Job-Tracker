import cron from "node-cron";
import Reminder from "../models/Reminder.js";
import Job from "../models/Job.js";

export const listReminders = (userId) =>
  Reminder.find({ userId }).populate("jobId", "company role status").sort({ date: 1 });

export const createReminder = async (userId, payload) => {
  const job = await Job.findOne({ _id: payload.jobId, userId });

  if (!job) {
    const error = new Error("Job not found for reminder.");
    error.statusCode = 404;
    throw error;
  }

  return Reminder.create({ ...payload, userId });
};

export const updateReminder = async (userId, reminderId, payload) => {
  const reminder = await Reminder.findOneAndUpdate({ _id: reminderId, userId }, payload, {
    new: true,
    runValidators: true
  }).populate("jobId", "company role status");

  if (!reminder) {
    const error = new Error("Reminder not found.");
    error.statusCode = 404;
    throw error;
  }

  return reminder;
};

export const deleteReminder = async (userId, reminderId) => {
  const reminder = await Reminder.findOneAndDelete({ _id: reminderId, userId });

  if (!reminder) {
    const error = new Error("Reminder not found.");
    error.statusCode = 404;
    throw error;
  }

  return reminder;
};

export const startReminderCron = () => {
  cron.schedule("* * * * *", async () => {
    const dueReminders = await Reminder.find({
      date: { $lte: new Date() },
      sentAt: null
    }).populate("jobId", "company role");

    for (const reminder of dueReminders) {
      console.log(
        `Reminder due: ${reminder.type} for ${reminder.jobId?.company || "a job"} - ${
          reminder.jobId?.role || "unknown role"
        }`
      );
      reminder.sentAt = new Date();
      await reminder.save();
    }
  });
};
