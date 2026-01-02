import { AppDispatch, RootState } from "@/src/redux/store";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createEvent, getAllEvent, getEventById } from "./eventThunk";
import { Event } from "./eventTypes";
export const useEvent = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { event, events, loading, error } = useSelector(
    (state: RootState) => state.event
  );

  const create = useCallback(
    async (payload: Event) => {
      try {
        return await dispatch(createEvent(payload)).unwrap();
      } catch (error) {
        return Promise.reject(error);
      }
    },
    [dispatch]
  );

  const getAll = useCallback(async () => {
    try {
      const res = await dispatch(getAllEvent()).unwrap();
      return res;
    } catch (err) {
      return Promise.reject(err);
    }
  }, [dispatch]);

  const getById = useCallback(
    async (id: string) => {
      try {
        return await dispatch(getEventById(id)).unwrap();
      } catch (error) {
        return Promise.reject(error);
      }
    },
    [dispatch]
  );

  return { event, events, loading, error, create, getAll, getById };
};
