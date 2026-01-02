import { formDataGeneric } from "@/src/helpers/formatDataGeneric";
import { handleError } from "@/src/helpers/handleErrorApi";
import baseApi from "@/src/redux/api";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { Event } from "./eventTypes";

export const createEvent = createAsyncThunk(
  "/event/create",
  async (data: Event, thunkApi) => {
    try {
      const formData = formDataGeneric<Event>(data);
      const res = await baseApi.post(`/api/v1/events/create`, {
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

export const getAllEvent = createAsyncThunk(
  "event/getAll",
  async (_, thunkApi) => {
    try {
      const res = await baseApi.get(`/api/v1/events/fetching/alls`);
      return res.data;
    } catch (error) {
      return handleError(error, thunkApi);
    }
  }
);
export const getEventById = createAsyncThunk(
  "/event/byId",
  async (id: string, thunkApi) => {
    try {
      const res = await baseApi.get(`/api/v1/events/fetch/${id}`);
      return res.data;
    } catch (error) {
      return handleError(error, thunkApi);
    }
  }
);
