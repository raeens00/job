import express from "express";
import { recommendJobs } from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, recommendJobs);

export default router;
