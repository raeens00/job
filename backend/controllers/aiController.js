import axios from "axios";
import Job from "../models/Job.js";
import { sendResponse } from "../utils/response.js";

export const recommendJobs = async (req, res) => {
  try {
    // req.user exists via protect middleware
    const user = req.user;
    const skills = (user.skills || []).join(", ");

    const flaskUrl = process.env.FLASK_API_URL;
    if (!flaskUrl) return sendResponse(res, 500, false, "FLASK_API_URL not configured");

    const resp = await axios.post(flaskUrl, { skills });
    const recommendations = resp.data.recommended_jobs || resp.data.recommended || resp.data; // tolerant

    // If recommender returns job titles or job_id, try to map to DB jobs
    // Here we try to match by title (if returned)
    const titles = (recommendations || []).map(r => r.title).filter(Boolean);
    let matchedJobs = [];
    if (titles.length) {
      matchedJobs = await Job.find({ title: { $in: titles }, status: "approved" }).populate("recruiter_id", "name email");
    }

    // fallback: if matchedJobs empty, return the raw recommendations
    return sendResponse(res, 200, true, "Recommendations", matchedJobs.length ? matchedJobs : recommendations);
  } catch (err) {
    return sendResponse(res, 500, false, err.message);
  }
};
