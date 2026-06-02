import api from './axios.js';

export const getSkills = async () => {
  const response = await api.get('/skills');
  return response.data;
};

export const getSkill = async (id) => {
  const response = await api.get(`/skills/${id}`);
  return response.data;
};

export const createSkill = async (data) => {
  const response = await api.post('/skills', data);
  return response.data;
};

export const updateSkill = async ({ id, ...data }) => {
  const response = await api.put(`/skills/${id}`, data);
  return response.data;
};

export const deleteSkill = async (id) => {
  const response = await api.delete(`/skills/${id}`);
  return response.data;
};

export const logSkillProgress = async ({ id, xpGained, note }) => {
  const response = await api.post(`/skills/${id}/log`, { xpGained, note });
  return response.data;
};

export const getSkillHistory = async (id) => {
  const response = await api.get(`/skills/${id}/history`);
  return response.data;
};
