import api from "./axiosInstance";

// Post a new job
export const postJob = (payload) => api.post("/jobs", payload);

// Update an existing job
export const updateJob = (id, payload) => api.put(`/jobs/${id}`, payload);

// Delete a job
export const deleteJob = (id) => api.delete(`/jobs/${id}`);

// Get all jobs posted by recruiter
export const getMyJobs = () => api.get("/recruiter/my-jobs");

// Get all applicants for a specific job
export const getApplicants = (jobId) => api.get(`/jobs/${jobId}/applicants`);

// ✅ NEW: Update applicant status (Accepted / Rejected / Pending)
export const updateApplicantStatus = (appId, data) =>
  api.put(`/applications/${appId}/status`, data);
