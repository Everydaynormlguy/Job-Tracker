import express from "express";
import { deleteResume, listResumes, uploadResume } from "../controllers/resumeController.js";
import { uploadResume as upload } from "../config/upload.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/", listResumes);
router.post("/", upload.single("resume"), uploadResume);
router.delete("/:id", deleteResume);

export default router;
