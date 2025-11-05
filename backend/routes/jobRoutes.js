import express from "express";
import {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
  applyToJob,
  getApplicants,
  upload,
} from "../controllers/jobController.js";
import { protect } from "../middleware/authMiddleware.js";
import { isRecruiter } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public
router.get("/", getAllJobs);
router.get("/:id", getJobById);

// Candidate
router.post("/apply/:id", protect, upload.single("resume"), applyToJob);

// Recruiter
router.post("/", protect, isRecruiter, createJob);
router.put("/:id", protect, isRecruiter, updateJob);
router.delete("/:id", protect, isRecruiter, deleteJob);
router.get("/:id/applicants", protect, isRecruiter, getApplicants);

export default router;
