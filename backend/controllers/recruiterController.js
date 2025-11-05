import Job from "../models/Job.js";
import { sendResponse } from "../utils/response.js";

export const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiter_id: req.user._id }).sort({ createdAt: -1 });
    return sendResponse(res, 200, true, "Recruiter jobs", jobs);
  } catch (err) {
    return sendResponse(res, 500, false, err.message);
  }
};
