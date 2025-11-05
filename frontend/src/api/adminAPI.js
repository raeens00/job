import api from "./axiosInstance";

export const getOverview = () => api.get("/admin/overview");
export const approveJob = (id) => api.put(`/admin/approve-job/${id}`);
