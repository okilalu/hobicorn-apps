import { AppDispatch, RootState } from "@/src/redux/store";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createProfile, getProfile, getProfileById } from "./profileThunk";
import { Profile } from "./profileTypes";
export const useProfile = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { profile, profiles, loading, error } = useSelector(
    (state: RootState) => state.profile
  );

  const register = useCallback(
    async (payload: Profile) => {
      try {
        return await dispatch(createProfile(payload)).unwrap();
      } catch (error) {
        return Promise.reject(error);
      }
    },
    [dispatch]
  );

  const mine = useCallback(async () => {
    try {
      const res = await dispatch(getProfile()).unwrap();
      return res;
    } catch (err) {
      return Promise.reject(err);
    }
  }, [dispatch]);

  const profileById = useCallback(
    async (id: string) => {
      try {
        return await dispatch(getProfileById(id)).unwrap();
      } catch (error) {
        return Promise.reject(error);
      }
    },
    [dispatch]
  );

  return { profile, profiles, loading, error, register, mine, profileById };
};
