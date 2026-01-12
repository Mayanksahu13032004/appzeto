import api from "./axios";

export const createOrder = (data) =>
  api.post("/api/orders", data);

export const getUserOrders = (userId) =>
  api.get(`/api/orders/user/${userId}`);
