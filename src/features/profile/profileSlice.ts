import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createProfile, getProfile, getProfileById } from "./profileThunk";
import { Profile, ProfileState } from "./profileTypes";

const initialState: ProfileState = {
  profile: null,
  profiles: [],
  loading: false,
  error: null,
};
const setLoading = (state: ProfileState) => {
  (state.loading = true), (state.error = null);
};
const setError = (state: ProfileState, action: any) => {
  console.log("error event");

  state.loading = false;
  state.error = action.payload as string;
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // create event
    builder
      .addCase(createProfile.pending, setLoading)
      .addCase(
        createProfile.fulfilled,
        (state, action: PayloadAction<{ data: Profile }>) => {
          state.loading = false;
          state.profiles.push(action.payload.data);
        }
      )
      .addCase(createProfile.rejected, setError);

    //   get all event
    builder
      .addCase(getProfile.pending, setLoading)
      .addCase(
        getProfile.fulfilled,
        (state, action: PayloadAction<{ data: Profile[] }>) => {
          state.loading = false;
          // console.log(action.payload.data);

          state.profiles = action.payload.data;
        }
      )
      .addCase(getProfile.rejected, setError);

    //   get event by Id
    builder
      .addCase(getProfileById.pending, setLoading)
      .addCase(
        getProfileById.fulfilled,
        (state, action: PayloadAction<{ data: Profile }>) => {
          state.loading = false;
          state.profile = action.payload.data;
        }
      )
      .addCase(getProfileById.rejected, setError);
  },
});

export default profileSlice.reducer;
