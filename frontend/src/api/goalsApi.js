import api from './axios.js';

export const getGoals = async () => {
  const response = await api.get('/goals');
  return response.data;
};

export const getGoal = async (id) => {
  const response = await api.get(`/goals/${id}`);
  return response.data;
};

export const createGoal = async (data) => {
  const response = await api.post('/goals', data);
  return response.data;
};

export const updateGoal = async ({ id, ...data }) => {
  const response = await api.put(`/goals/${id}`, data);
  return response.data;
};

export const deleteGoal = async (id) => {
  const response = await api.delete(`/goals/${id}`);
  return response.data;
};

export const updateGoalProgress = async ({ id, progress }) => {
  const response = await api.put(`/goals/${id}/progress`, { progress });
  return response.data;
};

export const completeGoal = async (id) => {
  const response = await api.put(`/goals/${id}/complete`);
  return response.data;
};
