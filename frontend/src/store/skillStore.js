import { create } from 'zustand';

export const useSkillStore = create((set) => ({
  skills: [],
  isLoading: false,
  fetchSkills: async () => {},
  createSkill: async () => {},
  updateSkill: async () => {},
  deleteSkill: async () => {},
  logSkillPractice: async () => {},
}));
