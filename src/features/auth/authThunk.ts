import { handleError } from "@/src/helpers/handleErrorApi";
import { saveAccessToken, saveRefreshToken } from "@/src/helpers/tokenStorage";
import baseApi from "@/src/redux/api";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const login = createAsyncThunk(
  "auth/login",
  async (data: { email: string; password: string }, thunkApi) => {
    try {
      const res = await baseApi.post("/api/v1/auth/login", data);
      const { accessToken, refreshToken } = res.data.data;

      await saveAccessToken(accessToken);
      await saveRefreshToken(refreshToken);

      console.log("ACCESS:", accessToken);
      console.log("REFRESH:", refreshToken);

      return res.data;
    } catch (error) {
      return handleError(error, thunkApi);
    }
  }
);
export const register = createAsyncThunk(
  "auth/register",
  async (data: { email: string; password: string; role: string }, thunkApi) => {
    try {
      const res = await baseApi.post("/api/v1/auth/register", data);
      return res.data;
    } catch (error) {
      return handleError(error, thunkApi);
    }
  }
);

export const currentUser = createAsyncThunk(
  "auth/currentUser",
  async (_, thunkApi) => {
    try {
      const res = await baseApi.get("/api/v1/auth/me");
      return res.data;
    } catch (err) {
      return handleError(err, thunkApi);
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async (_, thunkApi) => {
  try {
    const res = await baseApi.post("/api/v1/auth/logout");
    return res.data;
  } catch (err) {
    return handleError(err, thunkApi);
  }
});
