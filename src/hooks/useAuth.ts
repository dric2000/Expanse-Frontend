import { loginUser, logoutUser } from "@/slices/authSlice";
import type { AppDispatch, RootState } from "@/store";
import type { LoginCredentials } from "@/types";
import { useDispatch, useSelector } from "react-redux";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();

  const user = useSelector((state: RootState) => state.auth.user);
  const access = useSelector((state: RootState) => state.auth.access);
  const refresh = useSelector((state: RootState) => state.auth.refresh);
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );
  const isLoading = useSelector((state: RootState) => state.auth.isLoading);
  const error = useSelector((state: RootState) => state.auth.error);

  const login = (credentials: LoginCredentials) => {
    dispatch(loginUser(credentials));
  };

  const logout = () => {
    dispatch(logoutUser());
  };

  return {
    user,
    access,
    refresh,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
  };
};
