import express from "express";
import { getOverview, approveJob } from "../controllers/adminController.js";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/overview", protect, isAdmin, getOverview);
router.put("/approve-job/:id", protect, isAdmin, approveJob);

export default router;
