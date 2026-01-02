import axios from "axios";

export const handleError = (error: unknown, thunkApi: any) => {
  if (axios.isAxiosError(error)) {
    return thunkApi.rejectWithValue(error.response?.data || error.message);
  }
  return thunkApi.rejectWithValue("Unexpected error");
};
