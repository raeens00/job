import User from "../models/User.js";
import Job from "../models/Job.js";
import { sendResponse } from "../utils/response.js";

export const getOverview = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalJobs = await Job.countDocuments();
    const totalApplications = 0; // implement if Application count needed
    return sendResponse(res, 200, true, "Overview fetched", { totalUsers, totalJobs, totalApplications });
  } catch (err) {
    return sendResponse(res, 500, false, err.message);
  }
};

export const approveJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return sendResponse(res, 404, false, "Job not found");
    job.status = "approved";
    await job.save();
    return sendResponse(res, 200, true, "Job approved", job);
  } catch (err) {
    return sendResponse(res, 500, false, err.message);
  }
};
