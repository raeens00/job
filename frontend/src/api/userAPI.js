import api from "./axiosInstance";

export const authRegister = (payload) => api.post("/auth/register", payload);
export const authLogin = (payload) => api.post("/auth/login", payload);
export const getProfile = () => api.get("/auth/profile");

// Jobs
export const fetchJobs = () => api.get("/jobs");
export const getJob = (id) => api.get(`/jobs/${id}`);
export const applyJob = (id) => api.post(`/jobs/apply/${id}`);
export const getRecommendations = () => api.post("/recommend");
