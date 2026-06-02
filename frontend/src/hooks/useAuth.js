import useAuthStore from '../store/authStore.js';

export function useAuth() {
  const { token, user, isAuthenticated, setAuth, clearAuth, updateUser } = useAuthStore();
  return { loading: false, token, user, isAuthenticated, setAuth, clearAuth, updateUser };
}
