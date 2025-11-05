import express from "express";
import { getMyJobs } from "../controllers/recruiterController.js";
import { protect } from "../middleware/authMiddleware.js";
import { isRecruiter } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/my-jobs", protect, isRecruiter, getMyJobs);

export default router;
