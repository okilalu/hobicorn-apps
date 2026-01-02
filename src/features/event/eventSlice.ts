import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createEvent, getAllEvent, getEventById } from "./eventThunk";
import { Event, EventState } from "./eventTypes";

const initialState: EventState = {
  event: null,
  events: [],
  loading: false,
  error: null,
};
const setLoading = (state: EventState) => {
  (state.loading = true), (state.error = null);
};
const setError = (state: EventState, action: any) => {
  console.log("error event");

  state.loading = false;
  state.error = action.payload as string;
};

const eventSlice = createSlice({
  name: "event",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // create event
    builder
      .addCase(createEvent.pending, setLoading)
      .addCase(
        createEvent.fulfilled,
        (state, action: PayloadAction<{ data: Event }>) => {
          state.loading = false;
          state.events.push(action.payload.data);
        }
      )
      .addCase(createEvent.rejected, setError);
    //   get all event
    builder
      .addCase(getAllEvent.pending, setLoading)
      .addCase(
        getAllEvent.fulfilled,
        (state, action: PayloadAction<{ data: Event[] }>) => {
          state.loading = false;
          // console.log(action.payload.data);

          state.events = action.payload.data;
        }
      )
      .addCase(getAllEvent.rejected, setError);

    //   get event by Id
    builder
      .addCase(getEventById.pending, setLoading)
      .addCase(
        getEventById.fulfilled,
        (state, action: PayloadAction<{ data: Event }>) => {
          state.loading = false;
          state.event = action.payload.data;
        }
      )
      .addCase(getEventById.rejected, setError);
  },
});

export default eventSlice.reducer;
