import api from "./api";

export const getRiders = () => api.get("/riders");
export const createRider = (data) => api.post("/riders", data);
export const updateRider = (id, data) => api.put(`/riders/${id}`, data);
export const deleteRider = (id) => api.delete(`/riders/${id}`);
