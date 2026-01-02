import { getRefreshToken } from "@/src/helpers/tokenStorage";
import refreshApi from "@/src/redux/refreshApi";

export const refreshToken = async () => {
  const refresh = await getRefreshToken();
  console.log("Refresh Token", refresh);
  if (!refresh) throw new Error("No refresh token");

  const res = await refreshApi.post(`/api/v1/auth/refresh`, {
    refreshToken: refresh,
  });

  return {
    accessToken: res.data.data.accessToken,
    // refreshToken: res.data.data.refreshToken,
  };
};
