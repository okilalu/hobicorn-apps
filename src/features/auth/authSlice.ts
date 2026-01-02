import { createSlice } from "@reduxjs/toolkit";
import { currentUser, login, logout, register } from "./authThunk";
import { AuthState } from "./authTypes";

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  error: null as string | null,
};

const setLoading = (state: AuthState) => {
  state.loading = true;
  state.error = null;
};

const setError = (state: AuthState, action: any) => {
  state.loading = false;
  state.error = action.payload as string;
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken(state, action) {
      state.token = action.payload;
    },
    logoutSuccess(state) {
      state.user = null;
      state.token = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, setLoading)
      .addCase(register.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload.data;
      })
      .addCase(register.rejected, setError)

      .addCase(login.pending, setLoading)
      .addCase(login.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload.data.user;
        s.token = a.payload.data.accessToken;
      })
      .addCase(login.rejected, setError)

      .addCase(currentUser.fulfilled, (s, a) => {
        s.user = a.payload.data;
      })

      .addCase(logout.fulfilled, (s) => {
        s.user = null;
        s.token = null;
      });
  },
});

export const { setToken, logoutSuccess } = authSlice.actions;
export default authSlice.reducer;
