import api from './axios.js';

export const getHabits = async () => {
  const response = await api.get('/habits');
  return response.data;
};

export const getHabit = async (id) => {
  const response = await api.get(`/habits/${id}`);
  return response.data;
};

export const createHabit = async (data) => {
  const response = await api.post('/habits', data);
  return response.data;
};

export const updateHabit = async ({ id, ...data }) => {
  const response = await api.put(`/habits/${id}`, data);
  return response.data;
};

export const deleteHabit = async (id) => {
  const response = await api.delete(`/habits/${id}`);
  return response.data;
};

export const completeHabit = async (id) => {
  const response = await api.post(`/habits/${id}/complete`);
  return response.data;
};

export const getHabitHistory = async (id) => {
  const response = await api.get(`/habits/${id}/history`);
  return response.data;
};

export const archiveHabit = async (id) => {
  const response = await api.put(`/habits/${id}/archive`);
  return response.data;
};
