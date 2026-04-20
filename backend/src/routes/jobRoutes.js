import express from "express";
import {
  analytics,
  createJob,
  deleteJob,
  insights,
  listJobs,
  updateJob
} from "../controllers/jobController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/", listJobs);
router.post("/", createJob);
router.get("/analytics", analytics);
router.get("/insights", insights);
router.patch("/:id", updateJob);
router.delete("/:id", deleteJob);

export default router;
