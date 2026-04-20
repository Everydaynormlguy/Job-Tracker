import Job, { JOB_STATUSES } from "../models/Job.js";
import Reminder from "../models/Reminder.js";
import Resume from "../models/Resume.js";

const assertResumeOwnership = async (resumeId, userId) => {
  if (!resumeId) return;

  const resume = await Resume.findOne({ _id: resumeId, userId });
  if (!resume) {
    const error = new Error("Resume not found for this user.");
    error.statusCode = 404;
    throw error;
  }
};

export const listJobs = (userId) =>
  Job.find({ userId }).populate("resumeId", "versionName fileUrl").sort({ appliedDate: -1 });

export const createJob = async (userId, payload) => {
  await assertResumeOwnership(payload.resumeId, userId);
  return Job.create({ ...payload, userId });
};

export const updateJob = async (userId, jobId, payload) => {
  await assertResumeOwnership(payload.resumeId, userId);

  const job = await Job.findOneAndUpdate({ _id: jobId, userId }, payload, {
    new: true,
    runValidators: true
  }).populate("resumeId", "versionName fileUrl");

  if (!job) {
    const error = new Error("Job not found.");
    error.statusCode = 404;
    throw error;
  }

  return job;
};

export const deleteJob = async (userId, jobId) => {
  const job = await Job.findOneAndDelete({ _id: jobId, userId });

  if (!job) {
    const error = new Error("Job not found.");
    error.statusCode = 404;
    throw error;
  }

  await Reminder.deleteMany({ jobId, userId });
  return job;
};

export const getAnalytics = async (userId) => {
  const jobs = await Job.find({ userId }).lean();
  const total = jobs.length;
  const interviews = jobs.filter((job) => ["Interview", "Offer"].includes(job.status)).length;
  const offers = jobs.filter((job) => job.status === "Offer").length;

  const statusDistribution = JOB_STATUSES.map((status) => ({
    name: status,
    value: jobs.filter((job) => job.status === status).length
  }));

  const weeklyMap = new Map();
  for (const job of jobs) {
    const date = new Date(job.appliedDate);
    const weekStart = new Date(date);
    weekStart.setDate(date.getDate() - date.getDay());
    weekStart.setHours(0, 0, 0, 0);
    const key = weekStart.toISOString().slice(0, 10);
    weeklyMap.set(key, (weeklyMap.get(key) || 0) + 1);
  }

  const weeklyActivity = [...weeklyMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-8)
    .map(([week, count]) => ({ week, applications: count }));

  const resumePerformance = await Job.aggregate([
    { $match: { userId } },
    {
      $group: {
        _id: "$resumeId",
        total: { $sum: 1 },
        interviews: {
          $sum: { $cond: [{ $in: ["$status", ["Interview", "Offer"]] }, 1, 0] }
        },
        offers: { $sum: { $cond: [{ $eq: ["$status", "Offer"] }, 1, 0] } }
      }
    },
    {
      $lookup: {
        from: "resumes",
        localField: "_id",
        foreignField: "_id",
        as: "resume"
      }
    },
    { $unwind: { path: "$resume", preserveNullAndEmptyArrays: true } },
    {
      $project: {
        _id: 0,
        resumeId: "$_id",
        versionName: { $ifNull: ["$resume.versionName", "No resume attached"] },
        total: 1,
        interviews: 1,
        offers: 1,
        interviewRate: {
          $cond: [{ $eq: ["$total", 0] }, 0, { $divide: ["$interviews", "$total"] }]
        }
      }
    },
    { $sort: { interviewRate: -1, total: -1 } }
  ]);

  return {
    total,
    interviewRate: total ? interviews / total : 0,
    offerRate: total ? offers / total : 0,
    statusDistribution,
    weeklyActivity,
    resumePerformance
  };
};

export const getInsights = async (userId) => {
  const jobs = await Job.find({ userId }).lean();

  if (!jobs.length) {
    return ["Start by logging your first applications so the insight engine has data to learn from."];
  }

  const weekendCount = jobs.filter((job) => {
    const day = new Date(job.appliedDate).getDay();
    return day === 0 || day === 6;
  }).length;

  const interviewCount = jobs.filter((job) => ["Interview", "Offer"].includes(job.status)).length;
  const interviewRate = interviewCount / jobs.length;

  const roleMap = new Map();
  for (const job of jobs) {
    const role = job.role.toLowerCase();
    const bucket = roleMap.get(role) || { total: 0, wins: 0, label: job.role };
    bucket.total += 1;
    bucket.wins += ["Interview", "Offer"].includes(job.status) ? 1 : 0;
    roleMap.set(role, bucket);
  }

  const bestRole = [...roleMap.values()]
    .filter((role) => role.total >= 2)
    .sort((a, b) => b.wins / b.total - a.wins / a.total)[0];

  const insights = [];

  if (weekendCount / jobs.length >= 0.45) {
    insights.push("You apply more on weekends. Try batching follow-ups on Monday mornings to keep momentum.");
  } else {
    insights.push("Your applications are mostly weekday-driven. That is a strong rhythm for timely recruiter replies.");
  }

  if (interviewRate < 0.2 && jobs.length >= 5) {
    insights.push("Your interview conversion is low. Tighten role targeting and tailor the top third of each resume.");
  } else {
    insights.push("Your interview conversion is healthy enough to start tracking which resume versions create the best outcomes.");
  }

  if (bestRole) {
    insights.push(`Your success rate is higher for ${bestRole.label} roles. Double down on similar postings.`);
  }

  return insights;
};
