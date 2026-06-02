import { create } from 'zustand';

export const useHabitStore = create((set) => ({
  habits: [],
  isLoading: false,
  fetchHabits: async () => {},
  createHabit: async () => {},
  updateHabit: async () => {},
  deleteHabit: async () => {},
  logHabit: async () => {},
}));
