import api from "./api";

export const getCooperatives = () => api.get("/cooperatives");
export const createCooperative = (data) => api.post("/cooperatives", data);
export const updateCooperative = (id, data) => api.put(`/cooperatives/${id}`, data);
export const deleteCooperative = (id) => api.delete(`/cooperatives/${id}`);
