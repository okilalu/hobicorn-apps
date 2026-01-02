import {
  clearAllTokens,
  removeAccessToken,
  saveAccessToken,
  saveRefreshToken,
} from "@/src/helpers/tokenStorage";
import { AppDispatch, RootState } from "@/src/redux/store";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logoutSuccess, setToken } from "./authSlice";
import { currentUser, login, logout, register } from "./authThunk";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { user, token, loading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const loginUser = useCallback(
    async (data: { email: string; password: string }) => {
      console.log("FORM VALUES:", data);

      const res = await dispatch(login(data)).unwrap();

      const access = res.data.accessToken;
      const refresh = res.data.refreshToken;

      await saveAccessToken(access);
      if (refresh) await saveRefreshToken(refresh);

      dispatch(setToken(access));
      return res;
    },
    [dispatch]
  );

  const registerUser = useCallback(
    async (data: { email: string; password: string; role: string }) => {
      const res = await dispatch(register(data)).unwrap();

      return res.data;
    },
    [dispatch]
  );

  const fetchCurrentUser = useCallback(
    () => dispatch(currentUser()).unwrap(),
    [dispatch]
  );

  const logoutUser = useCallback(async () => {
    await dispatch(logout()).unwrap();
    await clearAllTokens();
    dispatch(logoutSuccess());
  }, [dispatch]);

  const logoutLocal = useCallback(async () => {
    await clearAllTokens();
    dispatch(logoutSuccess());
  }, [dispatch]);

  const saveToken = useCallback(
    async (t: string | null) => {
      if (t) await saveAccessToken(t);
      else await removeAccessToken();
      dispatch(setToken(t));
    },
    [dispatch]
  );

  return {
    user,
    token,
    loading,
    error,
    loginUser,
    registerUser,
    fetchCurrentUser,
    logoutUser,
    logoutLocal,
    saveToken,
  };
};
