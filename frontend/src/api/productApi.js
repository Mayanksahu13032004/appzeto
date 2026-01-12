import api from "./axios";

export const getProducts = (page = 1) =>
  api.get(`/api/products?page=${page}`);

export const createProduct = (data) =>
  api.post("/api/products", data);
