import { create } from 'zustand';

const getInitialState = () => {
  try {
    const token = localStorage.getItem('cl_token');
    const userStr = localStorage.getItem('cl_user');
    const user = userStr ? JSON.parse(userStr) : null;
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
};

const { token: initialToken, user: initialUser } = getInitialState();

const useAuthStore = create((set) => ({
  token: initialToken,
  user: initialUser,
  isAuthenticated: !!initialToken,

  setAuth: (token, user) => {
    try {
      localStorage.setItem('cl_token', token);
      localStorage.setItem('cl_user', JSON.stringify(user));
    } catch {
      // storage unavailable
    }
    set({ token, user, isAuthenticated: true });
  },

  updateUser: (user) => {
    try {
      localStorage.setItem('cl_user', JSON.stringify(user));
    } catch {
      // storage unavailable
    }
    set({ user });
  },

  clearAuth: () => {
    try {
      localStorage.removeItem('cl_token');
      localStorage.removeItem('cl_user');
    } catch {
      // storage unavailable
    }
    set({ token: null, user: null, isAuthenticated: false });
  },
}));

export default useAuthStore;
