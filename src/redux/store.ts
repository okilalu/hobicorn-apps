import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "../features/auth";
import { eventSlice } from "../features/event";
// import { authMiddleware } from "./middleware";

export const store = configureStore({
  reducer: {
    event: eventSlice,
    auth: authSlice,
  },
  //   middleware: (getDefault) => getDefault().concat(authMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
