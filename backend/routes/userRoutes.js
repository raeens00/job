import express from "express";
import { updateProfile, getMyApplications } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.put("/profile", protect, updateProfile);
router.get("/applications", protect, getMyApplications);

export default router;
