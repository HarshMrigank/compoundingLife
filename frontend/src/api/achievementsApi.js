import api from './axios.js';

export const getAchievements = async () => {
  const response = await api.get('/achievements');
  return response.data;
};

export const getUserAchievements = async () => {
  const response = await api.get('/achievements/earned');
  return response.data;
};
