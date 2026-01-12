import api from "./axios";

// GET ADMIN DASHBOARD STATS
export const getDashboardStats = async () => {
  return api.get("/api/admin/dashboard");
};
