import { DatePipe } from "@angular/common";

export interface IEvent{
  id: string;
  name: string;
  date: string;
  category: string;
  description: string;
}

export interface INewEvent{
  name: string;
  date: string;
  category: string;
  description: string;
}
