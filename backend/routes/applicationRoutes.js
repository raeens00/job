import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { isRecruiter } from "../middleware/roleMiddleware.js";
import { updateApplicationStatus } from "../controllers/applicationController.js";

const router = express.Router();

// ✅ Update applicant status route
router.put("/:id/status", protect, isRecruiter, updateApplicationStatus);

export default router;
