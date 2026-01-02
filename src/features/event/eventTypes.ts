export interface Event {
  id: string;
  name: string;
  category: string;
  field: string;
  description: string;
  startTime: Date;
  endTime: Date;
  status: string;
}
export interface EventState {
  event: Event | null;
  events: Event[];
  loading: boolean;
  error: string | null;
}
