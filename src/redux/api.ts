import { refreshToken } from "@/src/features/auth/refreshToken";
import {
  getAccessToken,
  removeAccessToken,
  removeRefreshToken,
  saveAccessToken,
} from "@/src/helpers/tokenStorage";
import { uri } from "@/utils/uri";
import axios from "axios";

const baseApi = axios.create({
  baseURL: uri,
  timeout: 15000,
});

/* =========================
   REQUEST INTERCEPTOR
========================= */
baseApi.interceptors.request.use(
  async (config) => {
    const token = await getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* =========================
   RESPONSE INTERCEPTOR
========================= */
baseApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error?.response?.status;

    // ⛔ prevent infinite loop
    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // 🔄 refresh token
        const newToken = await refreshToken();

        await saveAccessToken(newToken.accessToken);
        // await saveRefreshToken(newToken.refreshToken);

        // 🔁 retry request dengan token baru
        originalRequest.headers.Authorization = `Bearer ${newToken.accessToken}`;
        return baseApi(originalRequest);
      } catch (refreshError) {
        // ❌ refresh gagal → logout
        await removeAccessToken();
        await removeRefreshToken();

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default baseApi;
