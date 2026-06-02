import { create } from 'zustand';

export const useGoalStore = create((set) => ({
  goals: [],
  isLoading: false,
  fetchGoals: async () => {},
  createGoal: async () => {},
  updateGoal: async () => {},
  deleteGoal: async () => {},
  toggleGoalStatus: async () => {},
}));
