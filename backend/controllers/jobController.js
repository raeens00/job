import multer from "multer";
import path from "path";
import fs from "fs";
import Job from "../models/Job.js";
import { Application } from "../models/Application.js";
import { sendResponse } from "../utils/response.js";

/* -------------------- File Upload Setup -------------------- */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = "uploads/resumes";
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

export const upload = multer({ storage });

/* -------------------- Recruiter: Create Job -------------------- */
export const createJob = async (req, res) => {
  try {
    const { title, description, skills_required, location, salary } = req.body;
    if (!title || !description || !skills_required)
      return sendResponse(res, 400, false, "Title, description and skills are required");

    const job = await Job.create({
      title,
      description,
      skills_required: Array.isArray(skills_required)
        ? skills_required
        : skills_required.split(",").map((s) => s.trim()),
      location,
      salary,
      recruiter_id: req.user._id,
    });

    return sendResponse(res, 201, true, "Job posted successfully", job);
  } catch (err) {
    return sendResponse(res, 500, false, err.message);
  }
};

/* -------------------- Get All Approved Jobs -------------------- */
export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "approved" })
      .sort({ createdAt: -1 })
      .populate("recruiter_id", "name email");

    return sendResponse(res, 200, true, "Jobs fetched", jobs);
  } catch (err) {
    return sendResponse(res, 500, false, err.message);
  }
};

/* -------------------- Get Single Job -------------------- */
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("recruiter_id", "name email");
    if (!job) return sendResponse(res, 404, false, "Job not found");
    return sendResponse(res, 200, true, "Job found", job);
  } catch (err) {
    return sendResponse(res, 500, false, err.message);
  }
};

/* -------------------- Recruiter: Update Job -------------------- */
export const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return sendResponse(res, 404, false, "Job not found");
    if (job.recruiter_id.toString() !== req.user._id.toString())
      return sendResponse(res, 403, false, "Not authorized");

    const updates = req.body;
    if (updates.skills_required && !Array.isArray(updates.skills_required)) {
      updates.skills_required = updates.skills_required.split(",").map((s) => s.trim());
    }

    Object.assign(job, updates);
    await job.save();
    return sendResponse(res, 200, true, "Job updated", job);
  } catch (err) {
    return sendResponse(res, 500, false, err.message);
  }
};

/* -------------------- Recruiter: Delete Job -------------------- */
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return sendResponse(res, 404, false, "Job not found");
    if (job.recruiter_id.toString() !== req.user._id.toString())
      return sendResponse(res, 403, false, "Not authorized");

    await job.deleteOne();
    return sendResponse(res, 200, true, "Job deleted");
  } catch (err) {
    return sendResponse(res, 500, false, err.message);
  }
};

/* -------------------- User: Apply to Job -------------------- */
export const applyToJob = async (req, res) => {
  try {
    const jobId = req.params.id;

    const job = await Job.findById(jobId);
    if (!job) return sendResponse(res, 404, false, "Job not found");

    // Prevent duplicate applications
    const existing = await Application.findOne({ user_id: req.user._id, job_id: jobId });
    if (existing) return sendResponse(res, 400, false, "Already applied");

    const { fullName, email, skills, experience } = req.body;
    const resumePath = req.file ? req.file.path : null;

    const application = await Application.create({
      user_id: req.user._id,
      recruiter_id: job.recruiter_id,
      job_id: jobId,
      fullName,
      email,
      skills,
      experience,
      resume: resumePath,
    });

    return sendResponse(res, 201, true, "Application submitted", application);
  } catch (err) {
    return sendResponse(res, 500, false, err.message);
  }
};

/* -------------------- Recruiter: Get Applicants -------------------- */
export const getApplicants = async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId);
    if (!job) return sendResponse(res, 404, false, "Job not found");
    if (job.recruiter_id.toString() !== req.user._id.toString())
      return sendResponse(res, 403, false, "Not authorized");

    const applications = await Application.find({ job_id: jobId })
      .populate("user_id", "name email")
      .sort({ createdAt: -1 });

    return sendResponse(res, 200, true, "Applicants fetched", applications);
  } catch (err) {
    return sendResponse(res, 500, false, err.message);
  }
};
