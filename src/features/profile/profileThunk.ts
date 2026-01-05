import { formDataGeneric } from "@/src/helpers/formatDataGeneric";
import { handleError } from "@/src/helpers/handleErrorApi";
import baseApi from "@/src/redux/api";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { Profile } from "./profileTypes";

export const createProfile = createAsyncThunk(
  "/profile/create",
  async (data: Profile, thunkApi) => {
    try {
      const formData = formDataGeneric<Profile>(data);
      const res = await baseApi.post(`/api/v1/profiles/create`, {
        formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return res.data;
    } catch (error) {
      return handleError(error, thunkApi);
    }
  }
);

export const getProfile = createAsyncThunk(
  "profile/mine",
  async (_, thunkApi) => {
    try {
      const res = await baseApi.get(`/api/v1/profiles/mine`);
      return res.data;
    } catch (error) {
      return handleError(error, thunkApi);
    }
  }
);

export const getProfileById = createAsyncThunk(
  "/profile/byId",
  async (id: string, thunkApi) => {
    try {
      const res = await baseApi.get(`/api/v1/profile/${id}`);
      return res.data;
    } catch (error) {
      return handleError(error, thunkApi);
    }
  }
);
