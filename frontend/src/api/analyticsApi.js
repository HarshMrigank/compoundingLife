import api from './axios.js';

export const getWeeklyConsistency = async () => {
  const response = await api.get('/analytics/weekly-consistency');
  return response.data;
};

export const getMonthlyGrowth = async () => {
  const response = await api.get('/analytics/monthly-growth');
  return response.data;
};

export const getHabitTrends = async () => {
  const response = await api.get('/analytics/habit-trends');
  return response.data;
};

export const getSkillProgression = async () => {
  const response = await api.get('/analytics/skill-progression');
  return response.data;
};

export const getAnalyticsSummary = async () => {
  const response = await api.get('/analytics/summary');
  return response.data;
};
