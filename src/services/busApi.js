import api from "./api";

// GET all buses
export const getBuses = async () => {
  const response = await api.get("/buses");
  return response.data;
};

// GET single bus
export const getBus = async (id) => {
  const response = await api.get(`/buses/${id}`);
  return response.data;
};

// ADD bus
export const addBus = async (bus) => {
  const response = await api.post("/buses", bus);
  return response.data;
};

// UPDATE bus
export const updateBus = async (id, bus) => {
  const response = await api.put(`/buses/${id}`, bus);
  return response.data;
};

// DELETE bus
export const deleteBus = async (id) => {
  const response = await api.delete(`/buses/${id}`);
  return response.data;
};